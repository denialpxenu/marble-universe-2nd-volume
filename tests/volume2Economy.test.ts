import { rewardForDrop, applyDropReward, TOKEN_CAP } from '../src/game/economy';

describe('prototype play rewards', () => {
  it('rewards every fifth drop and never exceeds the cap', () => {
    expect(rewardForDrop(4)).toBe(0);
    expect(rewardForDrop(5)).toBe(1);
    expect(applyDropReward(TOKEN_CAP, 10)).toBe(TOKEN_CAP);
    expect(applyDropReward(TOKEN_CAP - 1, 10)).toBe(TOKEN_CAP);
  });
});
