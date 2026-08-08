const config = require('../app.json').expo;
const pkg = require('../package.json');

describe('standalone Volume II identity', () => {
  it('has unique identifiers and no copied EAS binding', () => {
    expect(config.name).toBe('Marble Universe: Volume II');
    expect(config.slug).toBe('marble-universe-volume-2');
    expect(config.scheme).toBe('marbleuniverse2');
    expect(config.android.package).toBe('com.onyxmoon.marbleuniverse.volume2');
    expect(config.ios.bundleIdentifier).toBe('com.onyxmoon.marbleuniverse.volume2');
    expect(config.extra?.eas?.projectId).toBeUndefined();
    expect(config.updates?.url).toBeUndefined();
    expect(pkg.scripts.tunnel).toContain('8083');
  });
});
