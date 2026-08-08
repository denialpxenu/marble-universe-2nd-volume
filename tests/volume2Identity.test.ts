const config = require('../app.json').expo;
const pkg = require('../package.json');

describe('standalone Volume II identity', () => {
  it('has unique identifiers and its own complete EAS binding', () => {
    expect(config.name).toBe('Marble Universe: Volume II');
    expect(config.slug).toBe('marble-universe-volume-2');
    expect(config.scheme).toBe('marbleuniverse2');
    expect(config.android.package).toBe('com.onyxmoon.marbleuniverse.volume2');
    expect(config.ios.bundleIdentifier).toBe('com.onyxmoon.marbleuniverse.volume2');
    expect(config.owner).toBe('jatgp');
    expect(config.extra?.eas?.projectId).toMatch(/^[0-9a-f-]{36}$/);
    expect(config.extra?.eas?.projectId).not.toBe('232806ee-2b2d-45c1-b1e4-db1a8bd0e708');
    expect(config.updates?.url).toBe(`https://u.expo.dev/${config.extra.eas.projectId}`);
    expect(pkg.scripts.tunnel).toContain('8083');
  });
});
