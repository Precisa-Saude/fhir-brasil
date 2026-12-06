/**
 * FHIR Importer
 *
 * Parses FHIR R4 Bundles and extracts Observation resources with known LOINC codes,
 * mapping them to internal biomarker codes for storage as lab results.
 */

import {
  codeToLoinc,
  getDefinitionByCode,
  isValidCode,
  loincToCodeAt,
  methodVariantOf,
  normalizeCode,
} from './biomarkers';
import { BIOMARKER_CODE_SYSTEM, LOINC_SYSTEM, OBSERVATION_CATEGORY_SYSTEM } from './code-systems';
import type { FHIRBundle, FHIRObservation } from './fhir-types';
import { ordinalAnswerByCode, SNOMED_SYSTEM } from './ordinal-answers';
import type { Flag } from './types';
import { validateFHIRImportBundle } from './validators';

export interface ImportedObservation {
  /**
   * Código LOINC de resposta (`LA…`) lido de `valueCodeableConcept`, quando o
   * Bundle traz o resultado codificado, traduzido do SNOMED CT quando o
   * Bundle só traz ele. O `value` fica com o texto.
   */
  answerCode?: string;
  biomarkerCode: string;
  biomarkerName: string;
  collectionDate: string;
  /** `N` só quando o Bundle afirma Normal; vazia quando ele não traz interpretação. */
  flag: Flag;
  isQualitative: boolean;
  /** Ausente nos biomarcadores sem LOINC publicado, como composição corporal. */
  loincCode?: string;
  /** O `loincCode` quando ele é uma das variantes por método do biomarcador. */
  methodLoinc?: string;
  /** Lido do `referenceRange.type`, quando o Bundle o traz. */
  referenceKind?: 'decision-threshold' | 'reference-interval';
  referenceMax?: number;
  referenceMin?: number;
  unit: string;
  value: number | string;
}

export interface SkippedEntry {
  index: number;
  loincCode?: string;
  reason: string;
  resourceType?: string;
}

export interface ImportError {
  details: string;
  field: string;
}

export interface FHIRImportResult {
  errors: ImportError[];
  imported: ImportedObservation[];
  skipped: SkippedEntry[];
  totalProcessed: number;
}

/**
 * Limites de importação.
 *
 * Uma Observation exportada ocupa cerca de 1,25KB em JSON compacto e 2,75KB
 * quando o arquivo vem indentado, medido sobre um histórico real de 998
 * Observations em 61 laudos. Nesse tamanho, 5000 Observations dão 6,0MB
 * compactos ou 13,1MB indentados, e por isso o teto de arquivo é 15MB: cobre
 * as duas formas com folga.
 *
 * Na densidade desse mesmo histórico (16 Observations por laudo), 5000
 * equivalem a cerca de 300 laudos.
 */
const MAX_OBSERVATIONS = 5000;
const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB

/**
 * Resolve o código interno do biomarcador a partir do `code.coding`.
 *
 * LOINC primeiro, que é o vocabulário que arquivos de terceiros usam. Quando
 * não resolve, cai para o coding de códigos internos, presente nos arquivos
 * exportados pela própria plataforma.
 *
 * O fallback cobre dois casos: biomarcadores sem LOINC publicado (composição
 * corporal, densidade óssea, escore de cálcio) e arquivos antigos, exportados
 * quando esses biomarcadores saíam com o placeholder `99999-9`, que não
 * resolve para nada.
 */
function resolveBiomarkerCode(observation: FHIRObservation): {
  internalCode?: string;
  loincCode?: string;
  reason: string;
} {
  const coding = observation.code?.coding ?? [];
  const loincCode = coding.find((c) => c.system === LOINC_SYSTEM)?.code;
  const declaredCode = coding.find((c) => c.system === BIOMARKER_CODE_SYSTEM)?.code;
  const restingRate = codeToLoinc('MeasuredRMR');
  if (loincCode && (loincCode === restingRate || declaredCode === 'MeasuredRMR')) {
    if (
      declaredCode !== 'MeasuredRMR' ||
      coding.some((c) => c.system === LOINC_SYSTEM && c.code !== restingRate)
    ) {
      return {
        loincCode,
        reason:
          'Measured RMR requires an explicit measured biomarker coding consistent with the LOINC coding.',
      };
    }
  }

  const seenCodes = [
    ...(loincCode ? [`LOINC ${loincCode}`] : []),
    ...(declaredCode ? [`biomarker code ${declaredCode}`] : []),
  ];

  // Três motivos distintos de descarte, que antes se confundiam num só. Sem
  // essa separação, um arquivo em SNOMED relatava "nenhum código encontrado",
  // sugerindo `coding` vazio quando na verdade o código existia e estava num
  // system que não tratamos. Para importação de terceiros, é a diferença entre
  // um diagnóstico acionável e um enigma.
  let reason: string;
  if (seenCodes.length > 0) {
    reason = `Unknown code: ${seenCodes.join(', ')}`;
  } else if (coding.length > 0) {
    const systems = [...new Set(coding.map((c) => c.system ?? '(sem system)'))];
    reason = `No code in a supported system (found: ${systems.join(', ')})`;
  } else {
    reason = 'No code found in observation coding';
  }

  const bodySite = observation.bodySite?.coding?.find((c) => c.system === SNOMED_SYSTEM)?.code;
  const fromLoinc = loincCode ? loincToCodeAt(loincCode, bodySite) : undefined;
  if (fromLoinc) return { internalCode: fromLoinc, loincCode, reason };

  if (declaredCode && isValidCode(declaredCode)) {
    // `isValidCode` aceita alias, mas alias não serve como código armazenado:
    // 49 definições têm um, e tanto `codeToLoinc` quanto as faixas de
    // referência são indexadas só pelo canônico. Sem normalizar, `VLDL_Cholesterol`
    // entraria no lugar de `VLDL` e perderia o LOINC 13458-5 que ele tem.
    // Importar um Bundle é fronteira de dados, que é onde `normalizeCode` deve
    // ser aplicado.
    const canonical = normalizeCode(declaredCode);

    // `codeToLoinc` devolve undefined para quem não tem LOINC, que é o caso
    // esperado aqui. O campo fica de fora em vez de receber um valor inventado.
    return { internalCode: canonical, loincCode: codeToLoinc(canonical), reason };
  }

  return { loincCode, reason };
}

/**
 * Lê o resultado de um `valueCodeableConcept`.
 *
 * O texto vem de `text`, que é o que o laudo imprimiu; sem ele, do `display`
 * de um coding e, por último, do próprio código, para o resultado não sumir.
 *
 * `answerCode` guarda sempre o código LOINC de resposta, que é o que o
 * conversor lê. Um Bundle que só traz o SNOMED CT tem o código traduzido
 * quando ele é uma das respostas conferidas; um código local ou SNOMED
 * desconhecido não vira `answerCode`, e o resultado segue pelo texto.
 */
function readCodedValue(
  observation: FHIRObservation,
): { answerCode?: string; text: string } | undefined {
  const concept = observation.valueCodeableConcept;
  if (!concept) return undefined;
  const codings = concept.coding ?? [];
  const text =
    concept.text || codings.find((c) => c.display)?.display || codings.find((c) => c.code)?.code;
  if (!text) return undefined;
  const answerCode =
    codings.find((c) => c.system === LOINC_SYSTEM && c.code)?.code ??
    codings
      .map((c) => (c.code && c.system ? ordinalAnswerByCode(c.code, c.system) : undefined))
      .find((answer) => answer !== undefined)?.loinc.code;
  return { ...(answerCode && { answerCode }), text };
}

/**
 * Extract interpretation flag from Observation
 */
function extractFlag(observation: FHIRObservation): Flag {
  const code = observation.interpretation?.[0]?.coding?.[0]?.code;
  if (code === 'H' || code === 'HH') return 'H';
  if (code === 'L' || code === 'LL') return 'L';
  if (code === 'N') return 'N';
  return '';
}

/**
 * O nome da categoria HL7 de uma `Observation` que não é de laboratório, ou
 * `undefined` quando ela é de laboratório ou não declara categoria.
 */
function nonLaboratoryCategory(observation: FHIRObservation): string | undefined {
  const hl7Categories = (observation.category ?? []).flatMap((concept) =>
    (concept.coding ?? [])
      .filter((coding) => coding.system === OBSERVATION_CATEGORY_SYSTEM && coding.code)
      .map((coding) => String(coding.code)),
  );
  if (hl7Categories.length === 0 || hl7Categories.includes('laboratory')) return undefined;
  return hl7Categories.join(', ');
}

/**
 * Extract Observation resources from a FHIR Bundle
 */
export function extractObservationsFromBundle(bundle: FHIRBundle): {
  observations: FHIRObservation[];
  skipped: SkippedEntry[];
} {
  const observations: FHIRObservation[] = [];
  const skipped: SkippedEntry[] = [];

  for (let i = 0; i < bundle.entry.length; i++) {
    const entry = bundle.entry[i]!;
    if (!entry.resource) {
      skipped.push({ index: i, reason: 'Entry has no resource' });
      continue;
    }

    if (entry.resource.resourceType !== 'Observation') {
      // Non-observation resources are silently skipped (Patient, DiagnosticReport, etc.)
      continue;
    }

    // Só resultado de laboratório vira laudo. A exportação do prontuário põe no
    // mesmo Bundle sinais vitais, atividade do relógio e escores com códigos
    // que também existem no catálogo (peso, altura), e reimportar esse arquivo
    // sem este filtro criaria laudos a partir de medidas do perfil.
    // `Observation` sem categoria passa: arquivo de terceiro nem sempre a traz.
    const category = nonLaboratoryCategory(entry.resource);
    if (category) {
      skipped.push({
        index: i,
        reason: `Observation is not a laboratory result (category: ${category})`,
        resourceType: 'Observation',
      });
      continue;
    }

    if (observations.length >= MAX_OBSERVATIONS) {
      skipped.push({ index: i, reason: `Maximum of ${MAX_OBSERVATIONS} observations exceeded` });
      continue;
    }

    observations.push(entry.resource as FHIRObservation);
  }

  return { observations, skipped };
}

/**
 * Map a FHIR Observation to internal format using LOINC→biomarker code lookup
 */
export function mapFHIRObservationToInternal(
  observation: FHIRObservation,
  index: number,
): { observation: ImportedObservation } | { skipped: SkippedEntry } {
  const { internalCode, loincCode, reason } = resolveBiomarkerCode(observation);

  if (!internalCode) {
    return {
      skipped: { index, loincCode, reason, resourceType: 'Observation' },
    };
  }

  const definition = getDefinitionByCode(internalCode);

  // Extract value
  let value: number | string;
  let unit = '';
  let isQualitative = false;
  let answerCode: string | undefined;
  const codedValue = readCodedValue(observation);

  if (observation.valueQuantity?.value !== undefined) {
    value = observation.valueQuantity.value;
    unit = observation.valueQuantity.unit || observation.valueQuantity.code || '';
  } else if (observation.valueString) {
    value = observation.valueString;
    isQualitative = true;
  } else if (codedValue) {
    value = codedValue.text;
    answerCode = codedValue.answerCode;
    isQualitative = true;
  } else {
    return {
      skipped: {
        index,
        loincCode,
        reason: 'Observation has no value (valueQuantity, valueString or valueCodeableConcept)',
        resourceType: 'Observation',
      },
    };
  }

  // Extract collection date (effectiveDateTime or effectivePeriod.start)
  const collectionDate = observation.effectiveDateTime || observation.effectivePeriod?.start || '';
  if (!collectionDate) {
    return {
      skipped: {
        index,
        loincCode,
        reason: 'Observation has no effectiveDateTime or effectivePeriod.start',
        resourceType: 'Observation',
      },
    };
  }

  // Extract reference ranges
  let referenceMin: number | undefined;
  let referenceMax: number | undefined;
  let referenceKind: ImportedObservation['referenceKind'];
  if (observation.referenceRange?.[0]) {
    referenceMin = observation.referenceRange[0].low?.value;
    referenceMax = observation.referenceRange[0].high?.value;
    const meaning = observation.referenceRange[0].type?.coding?.find(
      (c) => c.system === 'http://terminology.hl7.org/CodeSystem/referencerange-meaning',
    )?.code;
    if (meaning === 'normal') referenceKind = 'reference-interval';
    else if (meaning === 'recommended') referenceKind = 'decision-threshold';
  }

  const imported: ImportedObservation = {
    ...(answerCode && { answerCode }),
    biomarkerCode: internalCode,
    biomarkerName:
      definition?.names.pt[0] || definition?.names.en[0] || observation.code.text || internalCode,
    collectionDate,
    flag: extractFlag(observation),
    isQualitative,
    loincCode,
    ...(loincCode && methodVariantOf(internalCode, loincCode) && { methodLoinc: loincCode }),
    ...(referenceKind && { referenceKind }),
    referenceMax,
    referenceMin,
    unit: unit || definition?.unit || '',
    value,
  };

  return { observation: imported };
}

/**
 * Process a complete FHIR Bundle for import
 */
export function processImportBundle(data: unknown): FHIRImportResult {
  // Structural validation
  const validationErrors = validateFHIRImportBundle(data);
  if (validationErrors.length > 0) {
    return {
      errors: validationErrors,
      imported: [],
      skipped: [],
      totalProcessed: 0,
    };
  }

  const bundle = data as FHIRBundle;

  // Extract observations
  const { observations, skipped } = extractObservationsFromBundle(bundle);

  // Map each observation to internal format
  const imported: ImportedObservation[] = [];
  const allSkipped: SkippedEntry[] = [...skipped];

  for (let i = 0; i < observations.length; i++) {
    const result = mapFHIRObservationToInternal(observations[i]!, i);

    if ('observation' in result) {
      imported.push(result.observation);
    } else {
      allSkipped.push(result.skipped);
    }
  }

  return {
    errors: [],
    imported,
    skipped: allSkipped,
    totalProcessed: observations.length,
  };
}

export { MAX_FILE_SIZE, MAX_OBSERVATIONS };
