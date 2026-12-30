import { anteil } from './messwerte';

describe('anteil', () => {
  it('rechnet den Wert in Prozent des Maximums um', () => {
    expect(anteil(45, 60)).toBe(75);
  });
  it('begrenzt auf 0 bis 100', () => {
    expect(anteil(130, 100)).toBe(100);
    expect(anteil(-5, 100)).toBe(0);
  });
  it('liefert 0 bei ungültigem Maximum statt NaN oder Infinity', () => {
    expect(anteil(10, 0)).toBe(0);
    expect(anteil(10, Number.NaN)).toBe(0);
    expect(anteil(Number.NaN, 100)).toBe(0);
  });
});
