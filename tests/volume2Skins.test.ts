import { defaultInventory, purchaseSkin, equipSkin, parseInventory, SKINS, DROP_CAP } from '../src/skins/localSkins';

describe('offline prototype skins', () => {
  it('enforces affordability, ownership and equip semantics', () => {
    const initial = { ...defaultInventory(), tokens: 10 };
    expect(purchaseSkin(initial, 'aurora')).toEqual(initial);
    const affordable = { ...initial, tokens: SKINS.nebula.cost };
    const bought = purchaseSkin(affordable, 'nebula');
    expect(bought.tokens).toBe(0);
    expect(bought.owned).toContain('nebula');
    expect(equipSkin(initial, 'aurora').equipped).toBe('cosmic');
    expect(equipSkin(bought, 'nebula').equipped).toBe('nebula');
  });

  it('validates persistence and safely falls back', () => {
    const value = { tokens: 7, drops: 6, owned: ['cosmic', 'nebula'], equipped: 'nebula' } as const;
    expect(parseInventory(JSON.stringify(value))).toEqual(value);
    expect(parseInventory('{bad')).toEqual(defaultInventory());
  });

  it('normalizes drops to safe bounded integers', () => {
    const raw = (drops: number) => JSON.stringify({ ...defaultInventory(), drops });
    expect(parseInventory(raw(-99)).drops).toBe(0);
    expect(parseInventory(raw(DROP_CAP + 1)).drops).toBe(DROP_CAP);
    expect(parseInventory(raw(Number.MAX_SAFE_INTEGER + 1))).toEqual(defaultInventory());
    expect(parseInventory(raw(1.5))).toEqual(defaultInventory());
  });
});
