## [3.6.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.5.1...v3.6.0) (2026-12-06)

### Features

* **core:** adiciona taxa metabólica de repouso medida ([#191](https://github.com/Precisa-Saude/fhir-brasil/issues/191)) ([ff846ff](https://github.com/Precisa-Saude/fhir-brasil/commit/ff846ff9267cf415388d424d3555c8279abc1faf))

## [3.5.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.5.0...v3.5.1) (2026-11-22)

### Bug Fixes

* **core:** completa identidade da mieloperoxidase no catálogo ([#190](https://github.com/Precisa-Saude/fhir-brasil/issues/190)) ([d57a72e](https://github.com/Precisa-Saude/fhir-brasil/commit/d57a72ecb91d7afc88dedd34c8a6ae949c4cff6e))

## [3.5.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.4.0...v3.5.0) (2026-11-20)

### Features

* **core:** Lp(a) por massa em código próprio (10835-7, mg/dL) ([#189](https://github.com/Precisa-Saude/fhir-brasil/issues/189)) ([7d78f34](https://github.com/Precisa-Saude/fhir-brasil/commit/7d78f34d718bc356d305a1cd1faf9f2c6f2c69a6))

## [3.4.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.3.5...v3.4.0) (2026-11-20)

### Features

* **core:** leucócitos e hemácias da urina por volume (30405-5, 30391-7) ([#188](https://github.com/Precisa-Saude/fhir-brasil/issues/188)) ([fef1b4a](https://github.com/Precisa-Saude/fhir-brasil/commit/fef1b4a81a5b932446e5bb0594c0c83b00b4fc7b))

### Chores

* **deps:** atualiza @precisa-saude/worktree-cli para 3.5.2 ([#187](https://github.com/Precisa-Saude/fhir-brasil/issues/187)) ([9d0e542](https://github.com/Precisa-Saude/fhir-brasil/commit/9d0e542d06520a912662d5dfadcf104405317c82)), closes [#77](https://github.com/Precisa-Saude/fhir-brasil/issues/77) [#71](https://github.com/Precisa-Saude/fhir-brasil/issues/71) [#73](https://github.com/Precisa-Saude/fhir-brasil/issues/73) [#74](https://github.com/Precisa-Saude/fhir-brasil/issues/74) [#76](https://github.com/Precisa-Saude/fhir-brasil/issues/76) [#57](https://github.com/Precisa-Saude/fhir-brasil/issues/57) [#33](https://github.com/Precisa-Saude/fhir-brasil/issues/33)

## [3.3.5](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.3.4...v3.3.5) (2026-11-19)

### Bug Fixes

* **lab-access:** revogação pendente resiste a falha do store e a metadados malformados ([#186](https://github.com/Precisa-Saude/fhir-brasil/issues/186)) ([24ac455](https://github.com/Precisa-Saude/fhir-brasil/commit/24ac455bc8bbaa4163911e340ce7ac97d9277c76)), closes [#177](https://github.com/Precisa-Saude/fhir-brasil/issues/177)

## [3.3.4](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.3.3...v3.3.4) (2026-11-19)

### Bug Fixes

* **lab-access:** revoke() sem tokens ainda revoga no provedor ([#185](https://github.com/Precisa-Saude/fhir-brasil/issues/185)) ([e11c457](https://github.com/Precisa-Saude/fhir-brasil/commit/e11c457f06340f407890a741357994d99d020ceb)), closes [#177](https://github.com/Precisa-Saude/fhir-brasil/issues/177)

## [3.3.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.3.2...v3.3.3) (2026-11-19)

### Bug Fixes

* **lab-access:** revogação no 401 após a renovação encerra o acesso ([#184](https://github.com/Precisa-Saude/fhir-brasil/issues/184)) ([42fe83d](https://github.com/Precisa-Saude/fhir-brasil/commit/42fe83deb12f27bf99daab16a74e779722ce5d79)), closes [#174](https://github.com/Precisa-Saude/fhir-brasil/issues/174)

## [3.3.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.3.1...v3.3.2) (2026-11-19)

### Bug Fixes

* **core:** grafias do SIGTAP ancoram o exame certo ([#182](https://github.com/Precisa-Saude/fhir-brasil/issues/182)) ([971599e](https://github.com/Precisa-Saude/fhir-brasil/commit/971599e98b4fcad3b829503d2b4cb8c66b2e41b4))

### CI/CD

* ativa a revisão automática dos PRs ([#183](https://github.com/Precisa-Saude/fhir-brasil/issues/183)) ([44bc58c](https://github.com/Precisa-Saude/fhir-brasil/commit/44bc58cc7c8626bbbd5999a1c904c71b8dfb125c))

## [3.3.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.3.0...v3.3.1) (2026-11-19)

### Bug Fixes

* **core:** CHCM impressa sem "Média" ancora em MCHC ([#181](https://github.com/Precisa-Saude/fhir-brasil/issues/181)) ([dafced8](https://github.com/Precisa-Saude/fhir-brasil/commit/dafced810ce334cff94de167275a90216c71404b))

## [3.3.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.2.0...v3.3.0) (2026-11-17)

### Features

* **lab-access:** publica o pacote no npm ([#180](https://github.com/Precisa-Saude/fhir-brasil/issues/180)) ([f2543fb](https://github.com/Precisa-Saude/fhir-brasil/commit/f2543fb37544237c6d608d0bc6babf6c18614c32))

### Build

* publicar os artefatos do IG pelo site, nas URLs canônicas ([#179](https://github.com/Precisa-Saude/fhir-brasil/issues/179)) ([7c64d46](https://github.com/Precisa-Saude/fhir-brasil/commit/7c64d46ca3a13592401a471ca7d274492aa4a630))

## [3.2.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.1.3...v3.2.0) (2026-11-17)

### Features

* **core:** células epiteliais da urina e "Relação Albumina/Globulina" da Dasa ([#178](https://github.com/Precisa-Saude/fhir-brasil/issues/178)) ([fbc1497](https://github.com/Precisa-Saude/fhir-brasil/commit/fbc1497401d7df120f9199ac3e47e96904a6d5f6))

## [3.1.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.1.2...v3.1.3) (2026-11-17)

### Bug Fixes

* **lab-access:** cliente do receptor conforme a especificação 0.2.2 ([#177](https://github.com/Precisa-Saude/fhir-brasil/issues/177)) ([d93fe2b](https://github.com/Precisa-Saude/fhir-brasil/commit/d93fe2bacfd582f981354ed2feda4ad38915b6de))

## [3.1.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.1.1...v3.1.2) (2026-11-16)

### Bug Fixes

* **ocr-utils:** "Hemoglobina" da fita da urina não encerra a seção ([#176](https://github.com/Precisa-Saude/fhir-brasil/issues/176)) ([dd2448f](https://github.com/Precisa-Saude/fhir-brasil/commit/dd2448f724d8d585acbb5196ca550ade156b44e3)), closes [#175](https://github.com/Precisa-Saude/fhir-brasil/issues/175)

## [3.1.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.1.0...v3.1.1) (2026-11-16)

### Bug Fixes

* **ocr-utils:** "Cloro" ancora o cloreto e o sedimento não encerra a urina ([#175](https://github.com/Precisa-Saude/fhir-brasil/issues/175)) ([62a0201](https://github.com/Precisa-Saude/fhir-brasil/commit/62a020100fc8ca2ad237f9bfbb609efecdeceaf2))

## [3.1.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.0.1...v3.1.0) (2026-11-16)

### Features

* **core:** perfis de acesso laboratorial por consentimento no IG ([#172](https://github.com/Precisa-Saude/fhir-brasil/issues/172)) ([b05bd9e](https://github.com/Precisa-Saude/fhir-brasil/commit/b05bd9e2ae874a690384df1fa5a0dbf3ff44e001))
* **core:** unidades do catálogo em uma grafia só, no padrão brasileiro ([#173](https://github.com/Precisa-Saude/fhir-brasil/issues/173)) ([909255c](https://github.com/Precisa-Saude/fhir-brasil/commit/909255c4ca65817325490cb9c51787da0a9deca0))
* **lab-access:** cliente do receptor para acesso laboratorial com consentimento ([#174](https://github.com/Precisa-Saude/fhir-brasil/issues/174)) ([c444af8](https://github.com/Precisa-Saude/fhir-brasil/commit/c444af8d3bc883c2d1625d820b628a25c6f11ec6))

## [3.0.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v3.0.0...v3.0.1) (2026-11-13)

### Bug Fixes

* **core:** "Tiroxina (T4) Livre" ancora o T4 livre ([#171](https://github.com/Precisa-Saude/fhir-brasil/issues/171)) ([1f4198e](https://github.com/Precisa-Saude/fhir-brasil/commit/1f4198e15e4cc7d50f2d26e947f5e9e58d63329d))

## [3.0.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v2.0.0...v3.0.0) (2026-11-11)

### ⚠ BREAKING CHANGES

* **core:** `labObservationToFHIR` e `labResultToFHIRBundle` não
escrevem mais `Observation.interpretation` quando a `flag` é a string
vazia. Quem passava `''` querendo dizer normal precisa passar `'N'`. O tipo
`Flag` passa a ser `'H' | 'L' | 'N' | ''`, e a `flag` de
`ImportedObservation` e de `LabResultEnvelope` pode vir `'N'`: o importador
devolve `'N'` para Observation com interpretação `N`, que antes voltava
como `''`.

Refs: PRE-395

### Features

* **core:** colunas regionais da densitometria e diâmetros do escore de cálcio no catálogo ([#170](https://github.com/Precisa-Saude/fhir-brasil/issues/170)) ([6a9b38e](https://github.com/Precisa-Saude/fhir-brasil/commit/6a9b38efc471f6a9e4588c66ac99e1c4b1e4c92f))

### Bug Fixes

* **core:** flag não determinada deixa de sair como Normal no Bundle ([#168](https://github.com/Precisa-Saude/fhir-brasil/issues/168)) ([510c426](https://github.com/Precisa-Saude/fhir-brasil/commit/510c4260e2ca80e6e9bdc23ddaef5239ec59f5ab))
* **rnds-sandbox:** propagate CLI exit status ([#167](https://github.com/Precisa-Saude/fhir-brasil/issues/167)) ([4dc2d75](https://github.com/Precisa-Saude/fhir-brasil/commit/4dc2d75e88f833bbb03315087d8902a70fb655b4)), closes [#166](https://github.com/Precisa-Saude/fhir-brasil/issues/166)

### Documentation

* **rnds:** o cliente é transporte, e o Bundle do conversor não é um documento REL ([#169](https://github.com/Precisa-Saude/fhir-brasil/issues/169)) ([3c8dd1d](https://github.com/Precisa-Saude/fhir-brasil/commit/3c8dd1df4867647f59aa727220b0577aa2657cfa))

## [2.0.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v1.1.2...v2.0.0) (2026-11-03)

### ⚠ BREAKING CHANGES

* **core:** o id das Observation de laudo passa pela gramática do R4
(`[A-Za-z0-9\-.]{1,64}`). Códigos de biomarcador com sublinhado
(`LDL_Peak_Size`) geravam ids inválidos; o sublinhado vira hífen
(`<laudo>-LDL-Peak-Size`). Quem indexa pelo id da Observation precisa
reindexar; `DiagnosticReport.result` acompanha automaticamente.

### Features

* **core:** exporta o prontuário num Bundle FHIR único, com conversores por tipo de dado ([fd2bb12](https://github.com/Precisa-Saude/fhir-brasil/commit/fd2bb12ab1714933ce2d03498e2735c8228607df))

## [1.1.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v1.1.1...v1.1.2) (2026-11-03)

### Bug Fixes

* **core:** sem sexo ou idade no contexto, a faixa por variante fica indefinida ([#163](https://github.com/Precisa-Saude/fhir-brasil/issues/163)) ([42152d2](https://github.com/Precisa-Saude/fhir-brasil/commit/42152d2c5a0a1ef2059ee65c03a3cdca2647174a))

## [1.1.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v1.1.0...v1.1.1) (2026-11-03)

### Bug Fixes

* **core:** confere pela fonte as onze faixas que não batiam com ela ([#164](https://github.com/Precisa-Saude/fhir-brasil/issues/164)) ([d4cd242](https://github.com/Precisa-Saude/fhir-brasil/commit/d4cd24207186aaa06e295bac2922a67860b27589))

### CI/CD

* adotar tooling v3 versionado com política de revisão ([#161](https://github.com/Precisa-Saude/fhir-brasil/issues/161)) ([f5cfc1a](https://github.com/Precisa-Saude/fhir-brasil/commit/f5cfc1a7faff750a92805302f3b344ae13100d3b))
* definir política explícita para revisão externa ([#162](https://github.com/Precisa-Saude/fhir-brasil/issues/162)) ([3f7bee7](https://github.com/Precisa-Saude/fhir-brasil/commit/3f7bee77496fb43225c7167b6c66d8c216c24627))

## [1.1.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v1.0.0...v1.1.0) (2026-10-09)

### Features

* **core:** estrona, massa livre de gordura e densidade óssea por DXA com LOINC ([#160](https://github.com/Precisa-Saude/fhir-brasil/issues/160)) ([fe7080f](https://github.com/Precisa-Saude/fhir-brasil/commit/fe7080fd150d4f7d04954482f097444a48c9f583))

## [1.0.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.43.0...v1.0.0) (2026-10-09)

### ⚠ BREAKING CHANGES

* **core:** sai o campo `category` de `BiomarkerDefinition` e de
`BiomarkerSearchPattern` (no lugar, `section`), e saem
`getBiomarkersByCategory`, `getBiomarkersForCategories`,
`toBiomarkerTests`, `CATEGORY_GROUPS`, `getCategoryGroup`,
`CATEGORY_SCREENING_INTERVALS`, `getScreeningInterval` e
`DEXA_CATEGORIES`. As referências para o modelo e os padrões de busca
continuam exportados na raiz do pacote, mas não mais pelo subpath
`/biomarkers`. Quem agrupava por categoria mantém a própria tabela,
como a plataforma da Precisa passou a fazer.

Refs: PRE-479

* test(core): comentário do teste da referência fala em seção, não em categoria

### Features

* **core:** seção de serviço HL7 v2-0074 no lugar da categoria clínica ([#159](https://github.com/Precisa-Saude/fhir-brasil/issues/159)) ([3b81812](https://github.com/Precisa-Saude/fhir-brasil/commit/3b81812e307b9ee47c0345ac5b13e9704aaea89b))

## [0.43.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.42.0...v0.43.0) (2026-10-09)

### Features

* **core:** TTPA e painel de autoanticorpos pelo fluxo de decisão do LOINC ([#158](https://github.com/Precisa-Saude/fhir-brasil/issues/158)) ([ea384a6](https://github.com/Precisa-Saude/fhir-brasil/commit/ea384a6354bea0ccde4ba6dded2d50065b8d7338))

## [0.42.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.41.3...v0.42.0) (2026-10-09)

### Features

* **core:** fósforo, cálcio iônico, IGF-1 e mais 10 entradas dos painéis americanos ([#157](https://github.com/Precisa-Saude/fhir-brasil/issues/157)) ([0ee7613](https://github.com/Precisa-Saude/fhir-brasil/commit/0ee7613a8ab96f87f490bd8725e13bdfb40fcd0f))

## [0.41.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.41.2...v0.41.3) (2026-10-09)

### Bug Fixes

* **core:** massa regional em libras, HOMA-IR em {index} e faixa de resultado em texto ([#156](https://github.com/Precisa-Saude/fhir-brasil/issues/156)) ([6f908b3](https://github.com/Precisa-Saude/fhir-brasil/commit/6f908b331dedaaf27ecc834837bcad23e625ad22))

## [0.41.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.41.1...v0.41.2) (2026-10-09)

### Bug Fixes

* **core:** hemácias em milhões por microlitro como M/uL ([#155](https://github.com/Precisa-Saude/fhir-brasil/issues/155)) ([3f0d8a8](https://github.com/Precisa-Saude/fhir-brasil/commit/3f0d8a8502900bf0d953ac15fe2623f0158963cb)), closes [platform#894](https://github.com/Precisa-Saude/platform/issues/894)

## [0.41.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.41.0...v0.41.1) (2026-10-09)

### Bug Fixes

* **core:** frase do espécime implícito só entra no prompt quando há pista ([#153](https://github.com/Precisa-Saude/fhir-brasil/issues/153)) ([1b0c8de](https://github.com/Precisa-Saude/fhir-brasil/commit/1b0c8de0a17aa7cd0bab2c5cf3f7ea59b603703e))
* **core:** grafias do laudo americano, A/G Ratio pelo LOINC e densidade óssea por região ([#154](https://github.com/Precisa-Saude/fhir-brasil/issues/154)) ([e8f2933](https://github.com/Precisa-Saude/fhir-brasil/commit/e8f293301e680013a3955037ddd539c3d26145aa))

## [0.41.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.40.0...v0.41.0) (2026-10-09)

### Features

* **core:** tira qualitativa na urina, método impresso e conceitos calculados no drill-down ([#151](https://github.com/Precisa-Saude/fhir-brasil/issues/151)) ([32b072a](https://github.com/Precisa-Saude/fhir-brasil/commit/32b072aedb88437f9d6f330a309aacceb4805b5a))

## [0.40.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.39.0...v0.40.0) (2026-10-09)

### Features

* **core:** loinc-drilldown lê os testes locais da auditoria e roda só pelo nome impresso ([#149](https://github.com/Precisa-Saude/fhir-brasil/issues/149)) ([2f669f9](https://github.com/Precisa-Saude/fhir-brasil/commit/2f669f91b85cf453a74ece6b20d9bdb44d5a6530))
* **core:** resultado ordinal codificado em LOINC e SNOMED CT ([#152](https://github.com/Precisa-Saude/fhir-brasil/issues/152)) ([30cb0a1](https://github.com/Precisa-Saude/fhir-brasil/commit/30cb0a1ed57f40d03eb623bfd0bca24c525a4029))

### Documentation

* **core:** rodada 11 roda os testes locais pelo caminho de produção, com aliases da âncora e Jev ([#150](https://github.com/Precisa-Saude/fhir-brasil/issues/150)) ([c19ea01](https://github.com/Precisa-Saude/fhir-brasil/commit/c19ea01a9b76f0c8a913c84b4f8841f337cfb384))

## [0.39.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.38.4...v0.39.0) (2026-10-08)

### Features

* **core:** loinc-drilldown ordena pelo método padrão da classe e anota a variante mais comum ([#148](https://github.com/Precisa-Saude/fhir-brasil/issues/148)) ([9b5df22](https://github.com/Precisa-Saude/fhir-brasil/commit/9b5df224285c7c1faccd0041be6a521647b15e83))

### Documentation

* **core:** experimento de drill-down LOINC com busca por eixos e escolhedor de decisão ([#147](https://github.com/Precisa-Saude/fhir-brasil/issues/147)) ([58079b0](https://github.com/Precisa-Saude/fhir-brasil/commit/58079b065154355dca980efa331058938ca437df))

## [0.38.4](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.38.3...v0.38.4) (2026-10-08)

### Bug Fixes

* **core:** aliases com a grafia do LOINC para HOMA-IR e totais de ômega-3 e ômega-6 ([#146](https://github.com/Precisa-Saude/fhir-brasil/issues/146)) ([6bad7ed](https://github.com/Precisa-Saude/fhir-brasil/commit/6bad7ed675dfc663e206db01703d80c435cc5ada))

## [0.38.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.38.2...v0.38.3) (2026-10-08)

### Bug Fixes

* **ocr-utils:** nomes da urina tipo I que encerravam a seção de urinálise ([#145](https://github.com/Precisa-Saude/fhir-brasil/issues/145)) ([c81ddaf](https://github.com/Precisa-Saude/fhir-brasil/commit/c81ddaf0675e4d99afda5825d41ad40fae17dac7))

## [0.38.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.38.1...v0.38.2) (2026-10-07)

### Bug Fixes

* **core:** grafias de laudos de produção que não ancoravam ([#144](https://github.com/Precisa-Saude/fhir-brasil/issues/144)) ([67b46de](https://github.com/Precisa-Saude/fhir-brasil/commit/67b46de70047a246782b1451d40b08469c134b2b))

### Documentation

* laudo de demonstração para rodar os comandos de linha de comando ([#143](https://github.com/Precisa-Saude/fhir-brasil/issues/143)) ([2511c4d](https://github.com/Precisa-Saude/fhir-brasil/commit/2511c4d40dd464313daedcdac93b357fc4fb643e))

## [0.38.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.38.0...v0.38.1) (2026-10-06)

### Bug Fixes

* **core:** fim da seção de urinálise, "PH" sozinho, faixa do BUN e T3 total ([#142](https://github.com/Precisa-Saude/fhir-brasil/issues/142)) ([0883163](https://github.com/Precisa-Saude/fhir-brasil/commit/08831639ce565d6bf60a0f12c0a143d3cb700573)), closes [#141](https://github.com/Precisa-Saude/fhir-brasil/issues/141)

## [0.38.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.37.2...v0.38.0) (2026-10-06)

### Features

* **ocr-utils:** grafias da Quest, BUN (3094-0) e seção da urinálise ([#141](https://github.com/Precisa-Saude/fhir-brasil/issues/141)) ([9e085ee](https://github.com/Precisa-Saude/fhir-brasil/commit/9e085ee28003911714c1fec2155b63e50c5fceb1))

## [0.37.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.37.1...v0.37.2) (2026-10-06)

### Bug Fixes

* **core:** coding LOINC com o display oficial, e o nome do laudo no text ([#140](https://github.com/Precisa-Saude/fhir-brasil/issues/140)) ([2fece1a](https://github.com/Precisa-Saude/fhir-brasil/commit/2fece1a5bb247c7b3cbff0008c2e0888c092a955))

## [0.37.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.37.0...v0.37.1) (2026-10-06)

### Bug Fixes

* **core:** separar razão ureia/creatinina (56997-0) da razão BUN/creatinina ([#139](https://github.com/Precisa-Saude/fhir-brasil/issues/139)) ([a5b139f](https://github.com/Precisa-Saude/fhir-brasil/commit/a5b139f3ed2220f552a5c9a17c8ff9552fda574b))

## [0.37.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.36.0...v0.37.0) (2026-10-06)

### Features

* **core:** material impresso contra o eixo System do código ([#138](https://github.com/Precisa-Saude/fhir-brasil/issues/138)) ([6296676](https://github.com/Precisa-Saude/fhir-brasil/commit/6296676f691bafe57b07ad9c1fde5f37e37951b4))
* **core:** registro de decisão por mapeamento LOINC e ficha no fhir-bio decision ([#137](https://github.com/Precisa-Saude/fhir-brasil/issues/137)) ([4f3f982](https://github.com/Precisa-Saude/fhir-brasil/commit/4f3f98222e2030558e70bd74ef4b69b792fc2914))

## [0.36.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.35.1...v0.36.0) (2026-10-06)

### Features

* **core:** snapshot LOINC com os seis eixos e os grupos, conferido no servidor oficial ([#136](https://github.com/Precisa-Saude/fhir-brasil/issues/136)) ([947923e](https://github.com/Precisa-Saude/fhir-brasil/commit/947923eed8d67bd48e01437dd6dae7f579317a7a))

## [0.35.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.35.0...v0.35.1) (2026-10-06)

### Bug Fixes

* **core:** D-dímero com o código FEU da faixa, e faixa de ensaio declara o código ([#135](https://github.com/Precisa-Saude/fhir-brasil/issues/135)) ([72f3170](https://github.com/Precisa-Saude/fhir-brasil/commit/72f3170f1a81c87f3a7072ed82dc928d3e5d6517))

## [0.35.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.34.0...v0.35.0) (2026-10-06)

### Features

* **core:** o método impresso no laudo escolhe o código LOINC do LDL ([#134](https://github.com/Precisa-Saude/fhir-brasil/issues/134)) ([e18d0fb](https://github.com/Precisa-Saude/fhir-brasil/commit/e18d0fb3169732c3a67dfa183c43f482a6afa0ee))

## [0.34.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.33.0...v0.34.0) (2026-10-06)

### Features

* **core:** faixa diz que tipo de afirmação é, e qual limite é corte clínico ([#133](https://github.com/Precisa-Saude/fhir-brasil/issues/133)) ([6598ed9](https://github.com/Precisa-Saude/fhir-brasil/commit/6598ed95e3386e589a0c6fbb15d5f0c719eb0f5e))

## [0.33.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.32.0...v0.33.0) (2026-10-06)

### Features

* **core:** revisão dos seis eixos do LOINC, com teste de eixos e caminho UCUM ([#131](https://github.com/Precisa-Saude/fhir-brasil/issues/131)) ([b66be4f](https://github.com/Precisa-Saude/fhir-brasil/commit/b66be4f14d258a29b008ef48b27e402ff0d827a7))

## [0.32.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.31.6...v0.32.0) (2026-10-06)

### Features

* **core:** a chave de fonte passa a resolver pelo próprio pacote ([#130](https://github.com/Precisa-Saude/fhir-brasil/issues/130)) ([eeb3aaa](https://github.com/Precisa-Saude/fhir-brasil/commit/eeb3aaad36179f43f1ec03699ab2aca5949654d6)), closes [#129](https://github.com/Precisa-Saude/fhir-brasil/issues/129)

### Documentation

* template e caminho para grafia não reconhecida ([#129](https://github.com/Precisa-Saude/fhir-brasil/issues/129)) ([4a93423](https://github.com/Precisa-Saude/fhir-brasil/commit/4a93423dbaae739ecd25deef2a0b02885f31e5c2)), closes [#103](https://github.com/Precisa-Saude/fhir-brasil/issues/103)

## [0.31.6](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.31.5...v0.31.6) (2026-10-02)

### Bug Fixes

* colunas "Total Fat" e "Total Lean" da tendência do DEXA resolvem no catálogo ([#128](https://github.com/Precisa-Saude/fhir-brasil/issues/128)) ([ccd250d](https://github.com/Precisa-Saude/fhir-brasil/commit/ccd250dc19d41034ed681a4b0da83c915bfe6029)), closes [#127](https://github.com/Precisa-Saude/fhir-brasil/issues/127)

## [0.31.5](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.31.4...v0.31.5) (2026-10-02)

### Bug Fixes

* linha "Arms Total" do DEXA vai para o código regional ([#127](https://github.com/Precisa-Saude/fhir-brasil/issues/127)) ([22bfcd1](https://github.com/Precisa-Saude/fhir-brasil/commit/22bfcd1d6d335b7bbb579d93f41b5e195ef68d72))

## [0.31.4](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.31.3...v0.31.4) (2026-10-02)

### Bug Fixes

* nome em caixa diferente e nome quebrado em duas linhas ([#126](https://github.com/Precisa-Saude/fhir-brasil/issues/126)) ([ff48beb](https://github.com/Precisa-Saude/fhir-brasil/commit/ff48beb41962d1ec718a54071f2d06e7b4bd8fc3))

## [0.31.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.31.2...v0.31.3) (2026-10-02)

### Bug Fixes

* **core:** unidade canônica, da definição e da faixa concordam no catálogo ([#124](https://github.com/Precisa-Saude/fhir-brasil/issues/124)) ([743ec18](https://github.com/Precisa-Saude/fhir-brasil/commit/743ec18556af454a6815603a00308ae12f5ab284))

## [0.31.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.31.1...v0.31.2) (2026-10-02)

### Bug Fixes

* **core:** diferencial do leucograma segue o que a PNS 2019 publica ([#123](https://github.com/Precisa-Saude/fhir-brasil/issues/123)) ([a714adc](https://github.com/Precisa-Saude/fhir-brasil/commit/a714adcfea943d52d80331037e9bb5014b9c471b))

## [0.31.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.31.0...v0.31.1) (2026-10-01)

### Bug Fixes

* **core:** gordura visceral com o prefixo da seção do DEXA resolve no catálogo ([#122](https://github.com/Precisa-Saude/fhir-brasil/issues/122)) ([858ec97](https://github.com/Precisa-Saude/fhir-brasil/commit/858ec975e76f29efc6f389e679cf9f838d366a38))

## [0.31.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.30.0...v0.31.0) (2026-10-01)

### Features

* **docs:** adota a linguagem visual da /laudos na landing ([#118](https://github.com/Precisa-Saude/fhir-brasil/issues/118)) ([a4d2256](https://github.com/Precisa-Saude/fhir-brasil/commit/a4d225648e8bf63bf19f2ccc4b1e38a7f5bb5dc8))
* **docs:** diagramas em SVG no problema, quarto bloco da solução e botões em contorno ([#119](https://github.com/Precisa-Saude/fhir-brasil/issues/119)) ([c3a40fc](https://github.com/Precisa-Saude/fhir-brasil/commit/c3a40fc65dd6738624af7b949fbcfcfbd32077bc))

### Bug Fixes

* **core:** "Segmentados" resolve para os neutrófilos ([#120](https://github.com/Precisa-Saude/fhir-brasil/issues/120)) ([2e9d8bb](https://github.com/Precisa-Saude/fhir-brasil/commit/2e9d8bb13ef416959a99d94f354310743996ed02))

## [0.30.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.29.0...v0.30.0) (2026-09-29)

### Features

* **core:** resultado em texto no BRLabObservation, com a unidade impressa ao lado ([#117](https://github.com/Precisa-Saude/fhir-brasil/issues/117)) ([d455f54](https://github.com/Precisa-Saude/fhir-brasil/commit/d455f548e9f792c6a433753560c63676d5fdcd91))

## [0.29.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.28.0...v0.29.0) (2026-09-28)

### Features

* **core:** extensão superseded no IG, e exemplo de valor calculado ([#116](https://github.com/Precisa-Saude/fhir-brasil/issues/116)) ([684f9f4](https://github.com/Precisa-Saude/fhir-brasil/commit/684f9f441518318279426bdf748a575a98cab7fc))

## [0.28.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.27.0...v0.28.0) (2026-09-28)

### Features

* **core:** extensões de proveniência da extração no IG ([#115](https://github.com/Precisa-Saude/fhir-brasil/issues/115)) ([eca9707](https://github.com/Precisa-Saude/fhir-brasil/commit/eca970717e7cf7a79e9d7a77fac7cd9dbf96d0ed))

## [0.27.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.26.5...v0.27.0) (2026-09-24)

### Features

* **ocr-utils:** aceita cabeçalhos extras no extractWithModel ([#113](https://github.com/Precisa-Saude/fhir-brasil/issues/113)) ([61a898e](https://github.com/Precisa-Saude/fhir-brasil/commit/61a898ef754e70e22b16d034c4c18da05e75c744))

### Bug Fixes

* quebra volta a gerar versão maior ([#112](https://github.com/Precisa-Saude/fhir-brasil/issues/112)) ([c67e84e](https://github.com/Precisa-Saude/fhir-brasil/commit/c67e84ee717b832d3711a17e76b506a2a27c2819))

## [0.26.5](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.26.4...v0.26.5) (2026-09-22)

### Bug Fixes

* **core:** faixa de referência com um limite só, e uma por sexo ([#111](https://github.com/Precisa-Saude/fhir-brasil/issues/111)) ([db57572](https://github.com/Precisa-Saude/fhir-brasil/commit/db57572e5c8e4284381d56e3a6323d836a4ec7c8))

## [0.26.4](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.26.3...v0.26.4) (2026-09-19)

### Bug Fixes

* **ocr-utils:** limite solto cai do lado que o laudo imprimiu ([#110](https://github.com/Precisa-Saude/fhir-brasil/issues/110)) ([b1ae436](https://github.com/Precisa-Saude/fhir-brasil/commit/b1ae436469befaef1533a0d4b4927ca1b7b9a571))

## [0.26.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.26.2...v0.26.3) (2026-09-19)

### Bug Fixes

* **ocr-utils:** faixa de referência obrigatória no contrato ([#109](https://github.com/Precisa-Saude/fhir-brasil/issues/109)) ([92028e2](https://github.com/Precisa-Saude/fhir-brasil/commit/92028e2196f655c259c273099cc98b3a5722dbcd))

## [0.26.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.26.1...v0.26.2) (2026-09-19)

### Bug Fixes

* **ocr-utils:** o contrato decidia qual modelo aberto funcionava ([#108](https://github.com/Precisa-Saude/fhir-brasil/issues/108)) ([1561809](https://github.com/Precisa-Saude/fhir-brasil/commit/1561809387c7e7df6ff04c9bfba80bdb2ca85e9f))

## [0.26.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.26.0...v0.26.1) (2026-09-16)

### Bug Fixes

* **ci:** pacote novo recebia versão e nunca chegava ao npm ([#107](https://github.com/Precisa-Saude/fhir-brasil/issues/107)) ([0d10705](https://github.com/Precisa-Saude/fhir-brasil/commit/0d107052fec37f75fc5d6f7aa77f8a81406716a5))

## [0.26.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.25.1...v0.26.0) (2026-09-16)

### Features

* contrato de extração, pacote de PDF, e a separação da glicemia de jejum ([#106](https://github.com/Precisa-Saude/fhir-brasil/issues/106)) ([b0e3e79](https://github.com/Precisa-Saude/fhir-brasil/commit/b0e3e79835ca2358f1ff4561f3d3e95f121ce063))

## [0.25.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.25.0...v0.25.1) (2026-09-15)

### Bug Fixes

* **core:** "GFR CKD-EPI 2021" não resolvia para o eGFR ([#104](https://github.com/Precisa-Saude/fhir-brasil/issues/104)) ([85cfe1d](https://github.com/Precisa-Saude/fhir-brasil/commit/85cfe1dcc7eb4235139736373ffd8dc814e48fe3))

### Documentation

* registra o marcador que faz o push pular a CI ([#105](https://github.com/Precisa-Saude/fhir-brasil/issues/105)) ([20bef83](https://github.com/Precisa-Saude/fhir-brasil/commit/20bef832fc17b3bc50fe7b3cd7fa602ef7c95927)), closes [#104](https://github.com/Precisa-Saude/fhir-brasil/issues/104)

## [0.25.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.24.1...v0.25.0) (2026-09-14)

### Features

* **core:** nomes em português que os laboratórios realmente imprimem ([#103](https://github.com/Precisa-Saude/fhir-brasil/issues/103)) ([9d06fae](https://github.com/Precisa-Saude/fhir-brasil/commit/9d06faeebb272924be1c9a40dc3b7ac516e5ac20))

### Documentation

* números do catálogo não batiam com o pacote publicado ([#102](https://github.com/Precisa-Saude/fhir-brasil/issues/102)) ([83f71c8](https://github.com/Precisa-Saude/fhir-brasil/commit/83f71c8e698419c85489d696ee0634b0415115ae))

## [0.24.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.24.0...v0.24.1) (2026-09-08)

### Bug Fixes

* **core:** sinônimo genérico do VATVolume puxava linha de outro exame ([#101](https://github.com/Precisa-Saude/fhir-brasil/issues/101)) ([264df08](https://github.com/Precisa-Saude/fhir-brasil/commit/264df084f31df65909521b5b8860c25f4b80ed5a))

## [0.24.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.23.0...v0.24.0) (2026-09-08)

### Features

* **core:** código do tipo de amostra a partir do material do laudo ([#99](https://github.com/Precisa-Saude/fhir-brasil/issues/99)) ([9ad4623](https://github.com/Precisa-Saude/fhir-brasil/commit/9ad4623945a55c5892e179f7746255d988c26b4a))

## [0.23.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.22.3...v0.23.0) (2026-09-07)

### Features

* **core:** expõe entryFullUrl para quem acrescenta entrada ao Bundle ([#98](https://github.com/Precisa-Saude/fhir-brasil/issues/98)) ([05ad966](https://github.com/Precisa-Saude/fhir-brasil/commit/05ad96648dea40490f91d39d29abd3eb34a472c9))

## [0.22.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.22.2...v0.22.3) (2026-09-06)

### Bug Fixes

* **core:** referências do Bundle não resolviam e o fullUrl não era URN válida ([#97](https://github.com/Precisa-Saude/fhir-brasil/issues/97)) ([7645ee0](https://github.com/Precisa-Saude/fhir-brasil/commit/7645ee0641a42e975e9ddfab3ec8e688c5888d4a))

## [0.22.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.22.1...v0.22.2) (2026-09-05)

### Refactoring

* **core:** identificador em inglês nos testes da referência sem LOINC ([#96](https://github.com/Precisa-Saude/fhir-brasil/issues/96)) ([851cbb0](https://github.com/Precisa-Saude/fhir-brasil/commit/851cbb0f38635d0bbec6cd18940683565be2b4a0))

## [0.22.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.22.0...v0.22.1) (2026-09-05)

### Bug Fixes

* **core:** referência LLM sem LOINC em uma linha só ([#95](https://github.com/Precisa-Saude/fhir-brasil/issues/95)) ([5618eb4](https://github.com/Precisa-Saude/fhir-brasil/commit/5618eb44c6d4b7b3ec802810c51434e53441bbe3))

### CI/CD

* sincroniza template de review-dispatch (pr_number como number) ([#94](https://github.com/Precisa-Saude/fhir-brasil/issues/94)) ([22e5c38](https://github.com/Precisa-Saude/fhir-brasil/commit/22e5c382ef649931d91d19514d3ca7983e0252f6))

## [0.22.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.21.1...v0.22.0) (2026-09-05)

### Features

* **core:** cataloga Estrone, Magnesium sérico e Thyroglobulin ([#91](https://github.com/Precisa-Saude/fhir-brasil/issues/91)) ([dd3848c](https://github.com/Precisa-Saude/fhir-brasil/commit/dd3848cc237f5d876043b9d603c583317a9b150a))

### Bug Fixes

* **core:** troca o LOINC da vitamina D para o total 25(OH)D2+D3 ([#93](https://github.com/Precisa-Saude/fhir-brasil/issues/93)) ([12ade3a](https://github.com/Precisa-Saude/fhir-brasil/commit/12ade3ac123e5c284e4b2c33b294e98995152bf6))

### Chores

* **core:** atualiza o snapshot de códigos LOINC ([#92](https://github.com/Precisa-Saude/fhir-brasil/issues/92)) ([d72f919](https://github.com/Precisa-Saude/fhir-brasil/commit/d72f91957c13d1ca6acd36411d3ba429c2999a37))

## [0.21.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.21.0...v0.21.1) (2026-09-02)

### Bug Fixes

* **ocr-utils:** hífen entre palavras equivale a espaço na ancoragem ([#90](https://github.com/Precisa-Saude/fhir-brasil/issues/90)) ([1199623](https://github.com/Precisa-Saude/fhir-brasil/commit/119962335165b830d442a84855c1ac174105faf1))

## [0.21.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.20.3...v0.21.0) (2026-08-29)

### Features

* **core:** reconhece bioimpedância e adipometria como composição corporal ([#88](https://github.com/Precisa-Saude/fhir-brasil/issues/88)) ([c4277eb](https://github.com/Precisa-Saude/fhir-brasil/commit/c4277ebce22ffc06cee4d5149fa9ffb64a45ab2b)), closes [#87](https://github.com/Precisa-Saude/fhir-brasil/issues/87)

## [0.20.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.20.2...v0.20.3) (2026-08-29)

### Bug Fixes

* **core:** alias nu dos sítios de dobra em inglês e guarda de circunferência ([#87](https://github.com/Precisa-Saude/fhir-brasil/issues/87)) ([3dbefd1](https://github.com/Precisa-Saude/fhir-brasil/commit/3dbefd1f0239169ed56abe8697922386e54daa94))

## [0.20.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.20.1...v0.20.2) (2026-08-28)

### Bug Fixes

* **core:** albumina urinária deixa de virar albumina sérica ([#86](https://github.com/Precisa-Saude/fhir-brasil/issues/86)) ([59b62af](https://github.com/Precisa-Saude/fhir-brasil/commit/59b62af36cc34cb6f19baa927d969984d98d5e59))

## [0.20.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.20.0...v0.20.1) (2026-08-28)

### Bug Fixes

* **core:** round-trip preserva biomarcadores sem LOINC ([#85](https://github.com/Precisa-Saude/fhir-brasil/issues/85)) ([0528a5d](https://github.com/Precisa-Saude/fhir-brasil/commit/0528a5d96c994c32522c87006dcd03b70c0c0c63)), closes [#82](https://github.com/Precisa-Saude/fhir-brasil/issues/82)

## [0.20.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.19.0...v0.20.0) (2026-08-28)

### Features

* **core:** índice de massa muscular e circunferência da panturrilha ([#84](https://github.com/Precisa-Saude/fhir-brasil/issues/84)) ([92438ba](https://github.com/Precisa-Saude/fhir-brasil/commit/92438ba26b20134a4eddfe61810c3af4e8f62a4b)), closes [#83](https://github.com/Precisa-Saude/fhir-brasil/issues/83)

## [0.19.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.18.0...v0.19.0) (2026-08-28)

### Features

* **core:** bioimpedância, dobras cutâneas e antropometria ([#83](https://github.com/Precisa-Saude/fhir-brasil/issues/83)) ([7affc87](https://github.com/Precisa-Saude/fhir-brasil/commit/7affc874166600eb306e81873016bc07bfe38cbd))

## [0.18.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.17.4...v0.18.0) (2026-08-28)

### Features

* **core:** amplia limites de importação para 5000 Observations ([#81](https://github.com/Precisa-Saude/fhir-brasil/issues/81)) ([47cc667](https://github.com/Precisa-Saude/fhir-brasil/commit/47cc6678224318d48c9e698a04e5767baf897dc0))

### Chores

* **ci:** alinha o _release.yml ao template do tooling ([#80](https://github.com/Precisa-Saude/fhir-brasil/issues/80)) ([afb73fe](https://github.com/Precisa-Saude/fhir-brasil/commit/afb73fe057d003ad2d6aeed3baae3a295889b973)), closes [#79](https://github.com/Precisa-Saude/fhir-brasil/issues/79)

## [0.17.4](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.17.3...v0.17.4) (2026-08-13)

### Bug Fixes

* **ci:** guard de release compara desde a última release, não o push ([#79](https://github.com/Precisa-Saude/fhir-brasil/issues/79)) ([ea4127a](https://github.com/Precisa-Saude/fhir-brasil/commit/ea4127a64e98086c271de2eb6d63d17d4060b8d5)), closes [#72](https://github.com/Precisa-Saude/fhir-brasil/issues/72)
* **ci:** não falha quando o Actions não pode abrir PR ([#73](https://github.com/Precisa-Saude/fhir-brasil/issues/73)) ([3c04c81](https://github.com/Precisa-Saude/fhir-brasil/commit/3c04c81bb25c5b8b6d1a230c5eeca7e3bceda08b))
* **ci:** o primeiro snapshot de LOINC era gerado e descartado ([#70](https://github.com/Precisa-Saude/fhir-brasil/issues/70)) ([e6bc632](https://github.com/Precisa-Saude/fhir-brasil/commit/e6bc632820f9915b4e45ad55b7c069d68270fe04))
* **ci:** publish-watch aceita pacote sem tag quando bate com o package.json ([#78](https://github.com/Precisa-Saude/fhir-brasil/issues/78)) ([72bc960](https://github.com/Precisa-Saude/fhir-brasil/commit/72bc9609eade39e3600202b7dbbcaf6cce1d9491)), closes [#48](https://github.com/Precisa-Saude/fhir-brasil/issues/48) [tooling#52](https://github.com/Precisa-Saude/tooling/issues/52)
* **ci:** publish-watch compara a versão do pacote, não a maior tag ([#77](https://github.com/Precisa-Saude/fhir-brasil/issues/77)) ([aff0378](https://github.com/Precisa-Saude/fhir-brasil/commit/aff0378f49fc244b734c06accaa778a1c7289473)), closes [tooling#51](https://github.com/Precisa-Saude/tooling/issues/51)
* **ci:** quebra a mensagem de commit do snapshot em parágrafos ([#71](https://github.com/Precisa-Saude/fhir-brasil/issues/71)) ([1f6fbe0](https://github.com/Precisa-Saude/fhir-brasil/commit/1f6fbe00e15b7d876060cc8d8350bcdeafaed93a))
* **ci:** remove flag inválida que quebrava o publish de recuperação ([#75](https://github.com/Precisa-Saude/fhir-brasil/issues/75)) ([fd831b1](https://github.com/Precisa-Saude/fhir-brasil/commit/fd831b1a98cfa7b64c9f39a8060b72c8673b4f89))
* **core:** troca o código LOINC da LDH, que está desencorajado ([#72](https://github.com/Precisa-Saude/fhir-brasil/issues/72)) ([da54e77](https://github.com/Precisa-Saude/fhir-brasil/commit/da54e77defdddefb114cb6fc04a3b7c149f5409a))

### Chores

* **ci:** sincroniza templates do cli 1.13.1 ([#76](https://github.com/Precisa-Saude/fhir-brasil/issues/76)) ([88beeac](https://github.com/Precisa-Saude/fhir-brasil/commit/88beeacc40bc1ce9e148aa0efeaec1b5d25caf76)), closes [tooling#47](https://github.com/Precisa-Saude/tooling/issues/47) [tooling#48](https://github.com/Precisa-Saude/tooling/issues/48) [tooling#50](https://github.com/Precisa-Saude/tooling/issues/50)
* **core:** atualiza o snapshot de códigos LOINC ([#74](https://github.com/Precisa-Saude/fhir-brasil/issues/74)) ([31ff88e](https://github.com/Precisa-Saude/fhir-brasil/commit/31ff88ec65f713cabd2c11dc37f8b0e877d0165a))

## [0.17.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.17.2...v0.17.3) (2026-08-10)

### Bug Fixes

* **core:** corrige três códigos LOINC inválidos ([#69](https://github.com/Precisa-Saude/fhir-brasil/issues/69)) ([52beb4f](https://github.com/Precisa-Saude/fhir-brasil/commit/52beb4f3918d10fd65faa195401a9cf436c1537e))

## [0.17.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.17.1...v0.17.2) (2026-08-10)

### Bug Fixes

* **core:** remove a razão ApoCIII/ApoA1, que não tinha fonte ([#68](https://github.com/Precisa-Saude/fhir-brasil/issues/68)) ([b51cdee](https://github.com/Precisa-Saude/fhir-brasil/commit/b51cdeeb9a4ab67eeda685151777434ddd2bc648)), closes [#3](https://github.com/Precisa-Saude/fhir-brasil/issues/3) [#3](https://github.com/Precisa-Saude/fhir-brasil/issues/3)

## [0.17.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.17.0...v0.17.1) (2026-08-10)

### Bug Fixes

* **ci:** separa código inexistente de resposta sem display name ([#66](https://github.com/Precisa-Saude/fhir-brasil/issues/66)) ([d622c7a](https://github.com/Precisa-Saude/fhir-brasil/commit/d622c7a34d0550eea159bdbb778efb7f2b59bd47))
* **core:** sobe o teto masculino de CK para o limite populacional ([#67](https://github.com/Precisa-Saude/fhir-brasil/issues/67)) ([9670348](https://github.com/Precisa-Saude/fhir-brasil/commit/9670348ebe84d8b3980912bfe1e33a9a9adb545a)), closes [#3](https://github.com/Precisa-Saude/fhir-brasil/issues/3)

## [0.17.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.16.6...v0.17.0) (2026-08-10)

### Features

* **ci:** confere os códigos LOINC contra a fonte oficial ([#65](https://github.com/Precisa-Saude/fhir-brasil/issues/65)) ([a630361](https://github.com/Precisa-Saude/fhir-brasil/commit/a6303614d9e966687b10bd19c9b329379f7afcdb))

## [0.16.6](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.16.5...v0.16.6) (2026-08-10)

### Bug Fixes

* **ci:** regenera o ValueSet e liga o gerador ao CI ([#64](https://github.com/Precisa-Saude/fhir-brasil/issues/64)) ([a43ea6d](https://github.com/Precisa-Saude/fhir-brasil/commit/a43ea6de2ee4763806c462ead328bdf5584a0662))

## [0.16.5](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.16.4...v0.16.5) (2026-08-10)

### Bug Fixes

* **core:** corrige piso da TFG e canonicaliza unidades ([#63](https://github.com/Precisa-Saude/fhir-brasil/issues/63)) ([3409a16](https://github.com/Precisa-Saude/fhir-brasil/commit/3409a16bd038163281302671d953b7a184a906ec))

### Chores

* **ci:** sincroniza templates e declara divergências deliberadas ([#62](https://github.com/Precisa-Saude/fhir-brasil/issues/62)) ([e62ac6d](https://github.com/Precisa-Saude/fhir-brasil/commit/e62ac6d045ac43940b031bd654691d115fe632a7))

## [0.16.4](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.16.3...v0.16.4) (2026-08-03)

### Bug Fixes

* **ci:** completa o .precisa.json para o doctor voltar a auditar ([#61](https://github.com/Precisa-Saude/fhir-brasil/issues/61)) ([b72e90f](https://github.com/Precisa-Saude/fhir-brasil/commit/b72e90ff53962cbc81801c3b84d463fabe38b4fa)), closes [Precisa-Saude/tooling#42](https://github.com/Precisa-Saude/tooling/issues/42)
* **ocr-utils:** exigir fronteira de token e contexto de valor na ancoragem ([#60](https://github.com/Precisa-Saude/fhir-brasil/issues/60)) ([60313f8](https://github.com/Precisa-Saude/fhir-brasil/commit/60313f8142f3e2ac6fafbd857b677326e35073f9)), closes [#59](https://github.com/Precisa-Saude/fhir-brasil/issues/59) [#59](https://github.com/Precisa-Saude/fhir-brasil/issues/59)

### CI/CD

* atualizar GitHub Actions para o runtime Node 24 ([#57](https://github.com/Precisa-Saude/fhir-brasil/issues/57)) ([ae4f932](https://github.com/Precisa-Saude/fhir-brasil/commit/ae4f932b2fd8ec75d24f101064529b2097c1f22b))

## [0.16.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.16.2...v0.16.3) (2026-07-04)

### Bug Fixes

* **core:** alinhar faixas da eAG aos cortes diagnósticos da HbA1c ([#56](https://github.com/Precisa-Saude/fhir-brasil/issues/56)) ([4f1afc7](https://github.com/Precisa-Saude/fhir-brasil/commit/4f1afc718aef37ff451f0a46b65e3f6bc1f686a1))

### Chores

* **config:** remove @precisa-saude/fhir-calculators (extraído para repo próprio) ([#54](https://github.com/Precisa-Saude/fhir-brasil/issues/54)) ([4c9d722](https://github.com/Precisa-Saude/fhir-brasil/commit/4c9d7225b6218a332f9a24d4a3030ee0a9643099))

## [0.16.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.16.1...v0.16.2) (2026-06-04)

### Bug Fixes

* **core:** corrige faixa da razão AA/EPA (1–15 sem fonte → 3,7–40,7) ([#53](https://github.com/Precisa-Saude/fhir-brasil/issues/53)) ([bc30ed8](https://github.com/Precisa-Saude/fhir-brasil/commit/bc30ed8b1af1d4ae20da510c57c72ee3e77575f3))

## [0.16.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.16.0...v0.16.1) (2026-06-04)

### Bug Fixes

* **core:** Relação PSA livre/total como higher-better ([#52](https://github.com/Precisa-Saude/fhir-brasil/issues/52)) ([77adab2](https://github.com/Precisa-Saude/fhir-brasil/commit/77adab2b99edf82acbc50b8e07319e94a47684e1))

## [0.16.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.15.5...v0.16.0) (2026-06-04)

### Features

* **core:** faixas de atenção (âmbar) — HOMA-IR via warningMax e PSA livre/total via warningMin ([#51](https://github.com/Precisa-Saude/fhir-brasil/issues/51)) ([4313a5d](https://github.com/Precisa-Saude/fhir-brasil/commit/4313a5dcc7be30231ae17d887d62726a30235818))

## [0.15.5](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.15.4...v0.15.5) (2026-06-03)

### Bug Fixes

* **calculators:** corrige unidade da PCR no PhenoAge (mg/L → mg/dL) ([#50](https://github.com/Precisa-Saude/fhir-brasil/issues/50)) ([87ab3d2](https://github.com/Precisa-Saude/fhir-brasil/commit/87ab3d2118169869ea821e28c3980f13b1064423))
* **ci:** sincronizar versão do pacote rnds com o root ([#46](https://github.com/Precisa-Saude/fhir-brasil/issues/46)) ([21c22a5](https://github.com/Precisa-Saude/fhir-brasil/commit/21c22a5c5b1f5efbd5146e1f10b17ddd408d17f0)), closes [#39](https://github.com/Precisa-Saude/fhir-brasil/issues/39) [#39](https://github.com/Precisa-Saude/fhir-brasil/issues/39)

### Chores

* **ci:** publish-watch passa de cron 15min para diário ([#47](https://github.com/Precisa-Saude/fhir-brasil/issues/47)) ([f26bc31](https://github.com/Precisa-Saude/fhir-brasil/commit/f26bc317a67ad36c6825708839bf2fcdd8ca90cf))

## [0.15.4](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.15.3...v0.15.4) (2026-05-19)

### Bug Fixes

* **core:** remove zonas ótimas do D-Dímero e adiciona corte ajustado por idade ([#45](https://github.com/Precisa-Saude/fhir-brasil/issues/45)) ([bc750b4](https://github.com/Precisa-Saude/fhir-brasil/commit/bc750b4280d73e9d485dafce17a842b9b9bf7028)), closes [Precisa-Saude/platform#465-468](https://github.com/Precisa-Saude/platform/issues/465-468)

## [0.15.3](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.15.2...v0.15.3) (2026-05-19)

### Bug Fixes

* **docs:** corrigir exemplos da home + expor source nas faixas ([#44](https://github.com/Precisa-Saude/fhir-brasil/issues/44)) ([daf30b6](https://github.com/Precisa-Saude/fhir-brasil/commit/daf30b643ade5a8c5c466cbe8ed46b8803771af1))

## [0.15.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.15.1...v0.15.2) (2026-05-17)

### Bug Fixes

* **core:** corrigir LOINC de Omega3_Total para RBC (99620-7) ([dce8314](https://github.com/Precisa-Saude/fhir-brasil/commit/dce8314a85ec4cd172c994fe360c13d0a4b428e6)), closes [#41](https://github.com/Precisa-Saude/fhir-brasil/issues/41)

## [0.15.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.15.0...v0.15.1) (2026-05-17)

### Bug Fixes

* **core:** corrigir faixas clínicas e LOINCs após revisão Gemini 3.1 Pro ([29ef2da](https://github.com/Precisa-Saude/fhir-brasil/commit/29ef2dae6c4f54c8b1ecedfefa4add803921d4eb)), closes [#41](https://github.com/Precisa-Saude/fhir-brasil/issues/41)

## [0.15.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.14.1...v0.15.0) (2026-05-16)

### Features

* **core:** adicionar faixas de referência para DHL/LDH e β-hidroxibutirato ([#40](https://github.com/Precisa-Saude/fhir-brasil/issues/40)) ([6f39b7a](https://github.com/Precisa-Saude/fhir-brasil/commit/6f39b7ac2733de5f55bf0f25f83cc3662b4c7b2b))

### CI/CD

* passar mismatches via env no publish-watch ([#38](https://github.com/Precisa-Saude/fhir-brasil/issues/38)) ([88a67b1](https://github.com/Precisa-Saude/fhir-brasil/commit/88a67b141442fb98289dcda38f6bb3a5bdf255ea))
* pin actions e adicionar tripwire publish-watch (postmortem TanStack) ([#37](https://github.com/Precisa-Saude/fhir-brasil/issues/37)) ([f21c1c5](https://github.com/Precisa-Saude/fhir-brasil/commit/f21c1c56ac4bfc960f02d4bae19b4bf1d27ed14e))

## [0.14.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.14.0...v0.14.1) (2026-04-27)

### Bug Fixes

* **core:** adicionar warningMax em VATVolume para 3 faixas no gauge ([#35](https://github.com/Precisa-Saude/fhir-brasil/issues/35)) ([50d4d9c](https://github.com/Precisa-Saude/fhir-brasil/commit/50d4d9ca0fa0510656f1955313111db10ed51d4f))

## [0.14.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.13.0...v0.14.0) (2026-04-27)

### Features

* consumir Header e OpenFooter compartilhados do @precisa-saude/ui no site ([#32](https://github.com/Precisa-Saude/fhir-brasil/issues/32)) ([8b2e5a4](https://github.com/Precisa-Saude/fhir-brasil/commit/8b2e5a49e268684aa3f5340146b1befbab317095))

### Bug Fixes

* **core:** alinhar VATVolume aos limiares do GE Lunar CoreScan ([#34](https://github.com/Precisa-Saude/fhir-brasil/issues/34)) ([15ddaf8](https://github.com/Precisa-Saude/fhir-brasil/commit/15ddaf87f5304488db4c292ee1557d924a720ba5))

### CI/CD

* bump pnpm/action-setup para v5 (Node.js 24) ([#33](https://github.com/Precisa-Saude/fhir-brasil/issues/33)) ([6380659](https://github.com/Precisa-Saude/fhir-brasil/commit/638065929f57570a1f3b89fe971944b631303dc4))

### Chores

* **deps:** bump @precisa-saude/* para ^1.5.0 ([#31](https://github.com/Precisa-Saude/fhir-brasil/issues/31)) ([f761865](https://github.com/Precisa-Saude/fhir-brasil/commit/f7618658f064154350724c08605ab3b3c24acc8c))
* **lint:** remover override local redundante — test max-lines agora no preset compartilhado ([9feba5a](https://github.com/Precisa-Saude/fhir-brasil/commit/9feba5a9786068a99df694d4c26331cd4d6f1e05)), closes [#18](https://github.com/Precisa-Saude/fhir-brasil/issues/18) [#19](https://github.com/Precisa-Saude/fhir-brasil/issues/19)

## [0.13.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.12.0...v0.13.0) (2026-04-22)

### Features

* **rnds:** validar Bundles contra perfis BR* do IG fhir-brasil ([b388039](https://github.com/Precisa-Saude/fhir-brasil/commit/b388039edcd93b75be888ccd46daa738c1d96c53)), closes [#5](https://github.com/Precisa-Saude/fhir-brasil/issues/5)

## [0.12.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.11.0...v0.12.0) (2026-04-22)

### Features

* **ci:** adotar workflows canônicos split + doctor + publish-tag ([27bd465](https://github.com/Precisa-Saude/fhir-brasil/commit/27bd465e52a1ac842843dcb221e509d1a7f7a431))
* consumir @precisa-saude/agent-instructions + worktree-cli ([b49c199](https://github.com/Precisa-Saude/fhir-brasil/commit/b49c1997cbe8a1b415ef2d6b007f1f6d9c2066ef))

### Chores

* alinhar hooks husky, turbo.json e prettierignore ([e14e0a4](https://github.com/Precisa-Saude/fhir-brasil/commit/e14e0a4836384e96502e3aa7be4a34aafd414f29))
* **lint:** overrides para units.ts e testes data-driven ([02f91a5](https://github.com/Precisa-Saude/fhir-brasil/commit/02f91a560f9b4b0122f263e392e2a84bd96739c3))

## [0.11.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.10.1...v0.11.0) (2026-04-22)

### Features

- rnds-sandbox + 200 biomarcadores + taxonomia de 10 categorias ([09b0148](https://github.com/Precisa-Saude/fhir-brasil/commit/09b0148dfd27b4578ebff8544a8925afc6b6e89b))

### Bug Fixes

- **ci:** trocar PAT_TOKEN por GitHub App token no Release ([#26](https://github.com/Precisa-Saude/fhir-brasil/issues/26)) ([7fcff27](https://github.com/Precisa-Saude/fhir-brasil/commit/7fcff27c07885bc40dce63d239f961c0303fb13c))
- **core:** realinhar códigos TUSS do BRTUSSProcedimentosLabVS com tabela ANS oficial ([#24](https://github.com/Precisa-Saude/fhir-brasil/issues/24)) ([4c316f2](https://github.com/Precisa-Saude/fhir-brasil/commit/4c316f2c64fc2e80f73b6bad1699f41524c8b5b9))

### Chores

- **deps:** adotar @precisa-saude/ui e @precisa-saude/themes no site ([#22](https://github.com/Precisa-Saude/fhir-brasil/issues/22)) ([0a61d8c](https://github.com/Precisa-Saude/fhir-brasil/commit/0a61d8c534c9d3084d3f4e754acdece41a5de417))
- **deps:** adotar configs compartilhadas [@precisa-saude](https://github.com/precisa-saude) ([#21](https://github.com/Precisa-Saude/fhir-brasil/issues/21)) ([25b487e](https://github.com/Precisa-Saude/fhir-brasil/commit/25b487ed6b89603953bc0adb095fc72e11871502))
- **deps:** sync dotfiles + add pre-push hook ([#25](https://github.com/Precisa-Saude/fhir-brasil/issues/25)) ([819e37e](https://github.com/Precisa-Saude/fhir-brasil/commit/819e37e5af8e76546872ead1eb91499308bdc918))

## [0.10.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.10.0...v0.10.1) (2026-04-18)

### Bug Fixes

- **core:** auditoria clínica — faixas, fontes, variantes gestacionais e jejum ([#20](https://github.com/Precisa-Saude/fhir-brasil/issues/20)) ([aaf4b14](https://github.com/Precisa-Saude/fhir-brasil/commit/aaf4b141facbc6b767050fc23ebeded2dede1a25))

## [0.10.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.9.0...v0.10.0) (2026-04-07)

### Features

- **calculators:** adicionar calculadora eAG (PRE-182) ([#19](https://github.com/Precisa-Saude/fhir-brasil/issues/19)) ([c62f5de](https://github.com/Precisa-Saude/fhir-brasil/commit/c62f5de451f3212a7a6453d483475505db686aeb))
- **docs,ci:** preparar publicação do IG no Simplifier (PRE-181) ([#17](https://github.com/Precisa-Saude/fhir-brasil/issues/17)) ([67fbc66](https://github.com/Precisa-Saude/fhir-brasil/commit/67fbc6691f00fbb13d567e64efbb072bcb42fcc3))
- **docs:** adicionar terminologias brasileiras — TUSS, TISS, CID-10, SUS, IBGE, CNES ([#16](https://github.com/Precisa-Saude/fhir-brasil/issues/16)) ([20c0966](https://github.com/Precisa-Saude/fhir-brasil/commit/20c09660cf306710b4dbd86c747f43dd4023ad56))

### Bug Fixes

- **ci:** mover check de SIMPLIFIER_API_KEY para step-level ([#18](https://github.com/Precisa-Saude/fhir-brasil/issues/18)) ([61df4a7](https://github.com/Precisa-Saude/fhir-brasil/commit/61df4a727d8be77c0c35b98618f7fc8083e314eb))

### Documentation

- remover badge FHIR IG do README principal ([72c1f3b](https://github.com/Precisa-Saude/fhir-brasil/commit/72c1f3bec822985f63bcf71ca086c678d245b4e6))
- remover seção de instalação do IG ainda não publicado ([cc8e21a](https://github.com/Precisa-Saude/fhir-brasil/commit/cc8e21acfe22b1f557e8ad114f95b1adc8e8a543))

## [0.9.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.8.0...v0.9.0) (2026-04-07)

### Features

- **core,docs:** expandir unit configs, perfis FHIR e higiene operacional ([#15](https://github.com/Precisa-Saude/fhir-brasil/issues/15)) ([7d1c086](https://github.com/Precisa-Saude/fhir-brasil/commit/7d1c086d6927411724b9092490687faa6f10232e))

## [0.8.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.7.0...v0.8.0) (2026-04-07)

### Features

- **core:** Stage 4 — ADR calculadoras, helpers CPF/CNS, FHIRIdentifier ([#14](https://github.com/Precisa-Saude/fhir-brasil/issues/14)) ([fffe4f5](https://github.com/Precisa-Saude/fhir-brasil/commit/fffe4f5c70db3b82f04afec6996f3cb747563317))

## [0.7.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.6.2...v0.7.0) (2026-04-07)

### Features

- **docs:** Stage 3 — FHIR Implementation Guide com BRLabObservation via SUSHI ([#13](https://github.com/Precisa-Saude/fhir-brasil/issues/13)) ([55ddb18](https://github.com/Precisa-Saude/fhir-brasil/commit/55ddb186cf24594d7a34b4589750f185ce6deeee)), closes [#pattern](https://github.com/Precisa-Saude/fhir-brasil/issues/pattern) [#value](https://github.com/Precisa-Saude/fhir-brasil/issues/value)

## [0.6.2](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.6.1...v0.6.2) (2026-04-07)

### Bug Fixes

- **docs,site:** Stage 1 — reconciliar README, site e metadata com estado atual ([#11](https://github.com/Precisa-Saude/fhir-brasil/issues/11)) ([fbd5223](https://github.com/Precisa-Saude/fhir-brasil/commit/fbd5223c4217aea52d1ddc0999e284265ebd1b45))

### Refactoring

- **rnds:** Stage 2 — fixtures de teste e disclosure de produção ([#12](https://github.com/Precisa-Saude/fhir-brasil/issues/12)) ([f813100](https://github.com/Precisa-Saude/fhir-brasil/commit/f813100e1d22fd88041836b4ba31442f5035fb22))

## [0.6.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.6.0...v0.6.1) (2026-04-06)

### Bug Fixes

- **calculators,ocr-utils,rnds:** use workspace:^ for flexible semver range ([278a96d](https://github.com/Precisa-Saude/fhir-brasil/commit/278a96d373c0858e7a7d78447a99ea3b5bc23701))
- **ci:** use pnpm publish to resolve workspace: protocol ([176c571](https://github.com/Precisa-Saude/fhir-brasil/commit/176c5717dda7fdf1d418cc15085ea032528ed411))

### Documentation

- simplificar diagrama da seção Problema no README ([3617bed](https://github.com/Precisa-Saude/fhir-brasil/commit/3617bed91efec9281337d5ed873945bf092405f0))

## [0.6.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.5.1...v0.6.0) (2026-04-06)

### Features

- **docs:** redesenhar landing page com narrativa, grid e tema do landing ([#9](https://github.com/Precisa-Saude/fhir-brasil/issues/9)) ([6fa8e25](https://github.com/Precisa-Saude/fhir-brasil/commit/6fa8e25ef46af2d49416c84b87c02ecad0ad70d2))

### Refactoring

- **core,ocr-utils:** QA, cobertura CLI e conversão de unidades ([#10](https://github.com/Precisa-Saude/fhir-brasil/issues/10)) ([6d0d5c7](https://github.com/Precisa-Saude/fhir-brasil/commit/6d0d5c77078ad3b94dbef007136c0d2fecdaa32c))

### Documentation

- adicionar tabela resumo por publicação ao verificacao-citacoes.md ([0cb41b7](https://github.com/Precisa-Saude/fhir-brasil/commit/0cb41b70ffb1e49f8e022f40c52b432b9d9a3ea9))

## [0.5.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.5.0...v0.5.1) (2026-04-04)

### Bug Fixes

- **core:** padronizar resposta JSON dos comandos range e units com definição completa ([1cae8ee](https://github.com/Precisa-Saude/fhir-brasil/commit/1cae8eeade349381b5d224d56873434cc9a2d1c6))

### Documentation

- adicionar seção CLI ao README com exemplos de fhir-bio e fhir-ocr ([d30eb1c](https://github.com/Precisa-Saude/fhir-brasil/commit/d30eb1c7db7b5e29e17fe9c4466ab1d47a109e5b))
- remover seções em inglês e adicionar exemplos JSON à seção CLI ([0df226c](https://github.com/Precisa-Saude/fhir-brasil/commit/0df226c83461a5e23220f8022da2569f7343bb34))

## [0.5.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.4.1...v0.5.0) (2026-04-04)

### Features

- **core,ocr-utils:** adicionar CLI para fhir-bio e fhir-ocr ([#8](https://github.com/Precisa-Saude/fhir-brasil/issues/8)) ([6a92303](https://github.com/Precisa-Saude/fhir-brasil/commit/6a923035087af753d7924b2b330859afc8380df2))

### Documentation

- adicionar narrativa de problema, ecossistema e roadmap ao README ([#7](https://github.com/Precisa-Saude/fhir-brasil/issues/7)) ([74b758f](https://github.com/Precisa-Saude/fhir-brasil/commit/74b758f378f613def5e7f10835db6ad70a54504d))

### CI/CD

- restringir detecção de alterações no release para packages/ ([bc58967](https://github.com/Precisa-Saude/fhir-brasil/commit/bc5896700b16a01e8226c3fc0677574cc351a672))

## [0.4.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.4.0...v0.4.1) (2026-04-02)

### Bug Fixes

- **ci:** ignorar release em alterações apenas do site e tolerar versões já publicadas ([01f589d](https://github.com/Precisa-Saude/fhir-brasil/commit/01f589da249295b1e187cbc2339403e12ef14d2b))

## [0.4.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.3.1...v0.4.0) (2026-04-02)

### Features

- **docs:** adicionar links externos para LOINC, UCUM, SBPC/ML e RNDS nos cards de features ([7dabe4a](https://github.com/Precisa-Saude/fhir-brasil/commit/7dabe4ae7f9fa57a1019add73d57eb9496251791))

## [0.3.1](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.3.0...v0.3.1) (2026-04-01)

### Bug Fixes

- **ci:** unificar CI e publish em workflow único ([#6](https://github.com/Precisa-Saude/fhir-brasil/issues/6)) ([bb866e4](https://github.com/Precisa-Saude/fhir-brasil/commit/bb866e4e6948e95ed316da302e2bf6f1dedfe821))

## [0.3.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.2.0...v0.3.0) (2026-04-01)

### Features

- **rnds:** adicionar cliente HTTP para a RNDS ([#5](https://github.com/Precisa-Saude/fhir-brasil/issues/5)) ([225bea8](https://github.com/Precisa-Saude/fhir-brasil/commit/225bea8db1b580e849104f4d6f280b2ca2632a61))

### Documentation

- atualizar contagem de biomarcadores para 200+ em toda a documentação ([0489872](https://github.com/Precisa-Saude/fhir-brasil/commit/04898725b673ddfa1127410dcd0ea85d00f4d493))
- sincronizar fontes de referência e corrigir textos do README ([7a881f1](https://github.com/Precisa-Saude/fhir-brasil/commit/7a881f1906575e1ad892f9e22b4ee56767882b4a))

## [0.2.0](https://github.com/Precisa-Saude/fhir-brasil/compare/v0.1.8...v0.2.0) (2026-03-30)

### Features

- **core:** adicionar citações bibliográficas ABNT para todas as faixas de referência ([#4](https://github.com/Precisa-Saude/fhir-brasil/issues/4)) ([ea21385](https://github.com/Precisa-Saude/fhir-brasil/commit/ea21385254c4e066d264194d8905f3fc9783665b))
- landing page site ([#1](https://github.com/Precisa-Saude/fhir-brasil/issues/1)) ([b59bd44](https://github.com/Precisa-Saude/fhir-brasil/commit/b59bd4404335b25f29d69541b3e39fc39ebb9fdc))

### Bug Fixes

- **ci:** adicionar workflow_dispatch para deploy manual do site ([#2](https://github.com/Precisa-Saude/fhir-brasil/issues/2)) ([dde5f25](https://github.com/Precisa-Saude/fhir-brasil/commit/dde5f25519ef8c76d348f7497a992830ed178ef1))
- **ci:** atualizar node para 22 no workflow de release (semantic-release requer >=22.14) ([f8a71f2](https://github.com/Precisa-Saude/fhir-brasil/commit/f8a71f23a65fa8604cb4ae1269acd88a9dc2a416))
- **ci:** separar build e deploy do site com artifact passing ([9496e7d](https://github.com/Precisa-Saude/fhir-brasil/commit/9496e7d086573a6ef8f0df927ffab1ff4f6b1f7b))
- **ci:** substituir wrangler-action por npx wrangler direto ([877c71d](https://github.com/Precisa-Saude/fhir-brasil/commit/877c71ddbbe4e13ebae11c4c6d151a28decc3299))
- **ci:** trocar packageManager de npx para pnpm no wrangler-action ([515d4f0](https://github.com/Precisa-Saude/fhir-brasil/commit/515d4f0271261e0a948dc711cb15e89ada854209))
- **ci:** usar npm como packageManager no wrangler-action ([2dd9927](https://github.com/Precisa-Saude/fhir-brasil/commit/2dd992782e3ddc7e90444b16a601fcd1bd255fcd))
- **ci:** use npx for wrangler to avoid pnpm workspace root error ([68ef2db](https://github.com/Precisa-Saude/fhir-brasil/commit/68ef2db33c163ecc4bffe2b388bdf665f01dc02b))
- **core:** corrigir itens da terceira rodada de revisao ([0398fb0](https://github.com/Precisa-Saude/fhir-brasil/commit/0398fb028494179cc12cc6a66117e938afc6ba6c))
- **site:** corrigir layout mobile quebrado ([fdc0320](https://github.com/Precisa-Saude/fhir-brasil/commit/fdc03206ac24dbeaa35cbd337ae868842811aba8))

### CI/CD

- automatizar releases com semantic-release ([260759a](https://github.com/Precisa-Saude/fhir-brasil/commit/260759ae733c637958c5941aaa9ecf53f8b64653))
