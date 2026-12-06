import { describe, expect, it } from 'vitest';

import { codeToLoinc, findCodeByName, loincToCode } from '../biomarkers';
import { BIOMARKER_CODE_SYSTEM, LOINC_SYSTEM } from '../code-systems';
import { mapFHIRObservationToInternal } from '../importer';
import { getLoincEntry } from '../loinc-axes';

describe('calorimetria de repouso', () => {
  it('não deduz o método do LOINC genérico nem aceita uma previsão como medida', () => {
    const read = (codes: string[], measured: boolean) =>
      mapFHIRObservationToInternal(
        {
          resourceType: 'Observation',
          status: 'final',
          effectiveDateTime: '2024-01-15',
          valueQuantity: { value: 1800, unit: 'kcal/d' },
          code: {
            coding: [
              ...codes.map((code) => ({ code, system: LOINC_SYSTEM })),
              ...(measured ? [{ code: 'MeasuredRMR', system: BIOMARKER_CODE_SYSTEM }] : []),
            ],
          },
        },
        0,
      );
    expect(loincToCode('69429-9')).toBeUndefined();
    expect(read(['69429-9'], false)).toHaveProperty('skipped');
    expect(read(['82286-6'], true)).toHaveProperty('skipped');
    expect(read(['69429-9', '82286-6'], true)).toHaveProperty('skipped');
    expect(read(['69429-9'], true)).toHaveProperty('observation.biomarkerCode', 'MeasuredRMR');
  });
  it('identifica a medida sem inferir uma média de um minuto', () => {
    expect(findCodeByName('Taxa metabólica de repouso medida')).toBe('MeasuredRMR');
    expect(findCodeByName('Measured RMR')).toBe('MeasuredRMR');
    expect(codeToLoinc('MeasuredRMR')).toBe('69429-9');
    expect(getLoincEntry('69429-9')).toMatchObject({ property: 'EngRat', time: 'Pt' });
    expect(getLoincEntry('82278-3')).toMatchObject({ time: '1M^mean' });
  });
  it('mantém a taxa basal separada e não toma a estimativa por medida', () => {
    expect(findCodeByName('Basal Metabolic Rate')).toBe('BasalMetabolicRate');
    expect(findCodeByName('Predicted RMR')).not.toBe('MeasuredRMR');
  });
});
