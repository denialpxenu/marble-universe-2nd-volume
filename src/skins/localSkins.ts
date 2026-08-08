export type SkinId = 'cosmic' | 'nebula' | 'aurora' | 'supernova';
export type Skin = { id: SkinId; name: string; cost: number; colors: [string, string] };
export type Inventory = { tokens: number; drops: number; owned: SkinId[]; equipped: SkinId };

export const SKINS: Record<SkinId, Skin> = {
  cosmic: { id: 'cosmic', name: 'Cosmic Slate', cost: 0, colors: ['#818cf8', '#c4b5fd'] },
  nebula: { id: 'nebula', name: 'Nebula Bloom', cost: 8, colors: ['#c084fc', '#f472b6'] },
  aurora: { id: 'aurora', name: 'Aurora Drift', cost: 18, colors: ['#2dd4bf', '#67e8f9'] },
  supernova: { id: 'supernova', name: 'Supernova', cost: 32, colors: ['#fbbf24', '#fb7185'] },
};

export const DROP_CAP = 1_000_000;
export const defaultInventory = (): Inventory => ({ tokens: 0, drops: 0, owned: ['cosmic'], equipped: 'cosmic' });

export const purchaseSkin = (state: Inventory, id: SkinId): Inventory => {
  const skin = SKINS[id];
  if (state.owned.includes(id) || state.tokens < skin.cost) return state;
  return { ...state, tokens: state.tokens - skin.cost, owned: [...state.owned, id] };
};

export const equipSkin = (state: Inventory, id: SkinId): Inventory =>
  state.owned.includes(id) ? { ...state, equipped: id } : state;

const isSkin = (value: unknown): value is SkinId => typeof value === 'string' && value in SKINS;
export const parseInventory = (raw: string | null): Inventory => {
  try {
    const value = JSON.parse(raw ?? 'null') as Partial<Inventory> | null;
    if (!value || !Number.isSafeInteger(value.tokens) || !Number.isSafeInteger(value.drops) ||
      !Array.isArray(value.owned) || !value.owned.every(isSkin) || !isSkin(value.equipped) ||
      !value.owned.includes(value.equipped)) return defaultInventory();
    return { tokens: Math.max(0, Math.min(9999, value.tokens!)), drops: Math.max(0, Math.min(DROP_CAP, value.drops!)), owned: value.owned.filter((id, index) => value.owned!.indexOf(id) === index), equipped: value.equipped };
  } catch { return defaultInventory(); }
};
