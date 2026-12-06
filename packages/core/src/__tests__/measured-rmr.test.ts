import { describe, expect, it } from 'vitest';

import { codeToLoinc, findCodeByName } from '../biomarkers';
import { getLoincEntry } from '../loinc-axes';

describe('calorimetria de repouso', () => {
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
