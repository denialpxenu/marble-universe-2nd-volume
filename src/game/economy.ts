export const TOKEN_CAP = 9999;
export const DROPS_PER_TOKEN = 5;

export const rewardForDrop = (totalDrops: number): number =>
  totalDrops > 0 && totalDrops % DROPS_PER_TOKEN === 0 ? 1 : 0;

export const applyDropReward = (tokens: number, totalDrops: number): number =>
  Math.min(TOKEN_CAP, Math.max(0, tokens) + rewardForDrop(totalDrops));
