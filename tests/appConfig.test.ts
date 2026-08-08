const staticConfig = require('../app.json').expo;
const makeConfig = require('../app.config.js');

const androidSample = ['ca-app-pub-', '3940256', '099942544', '~', '3347511713'].join('');
const iosSample = ['ca-app-pub-', '3940256', '099942544', '~', '1458002511'].join('');
const pluginOptions = (config: any) => config.plugins.find((entry: any) => Array.isArray(entry) && entry[0] === 'react-native-google-mobile-ads')[1];

const effectiveConfig = (variant: string, androidId?: string, iosId?: string) => {
  process.env.EXPO_PUBLIC_APP_VARIANT = variant;
  if (androidId) process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_ID = androidId; else delete process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_ID;
  if (iosId) process.env.EXPO_PUBLIC_ADMOB_IOS_APP_ID = iosId; else delete process.env.EXPO_PUBLIC_ADMOB_IOS_APP_ID;
  return makeConfig({ config: staticConfig });
};

afterEach(() => {
  delete process.env.EXPO_PUBLIC_APP_VARIANT;
  delete process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_ID;
  delete process.env.EXPO_PUBLIC_ADMOB_IOS_APP_ID;
});

describe('effective dynamic Expo config', () => {
  it('uses Google’s exact documented sample application IDs in preview', () => {
    const config = effectiveConfig('preview');
    const ads = pluginOptions(config);
    expect(ads.androidAppId).toBe(androidSample);
    expect(ads.iosAppId).toBe(iosSample);
    expect(ads.androidAppId).toMatch(/^ca-app-pub-\d{16}~\d{10}$/);
    expect(ads.iosAppId).toMatch(/^ca-app-pub-\d{16}~\d{10}$/);
    expect(ads.userTrackingUsageDescription).toBe('This permission lets us show ads that are more relevant to you.');
    expect(ads.userTrackingUsageDescription).not.toMatch(/token|reward|earn/i);
  });

  it('uses supplied production IDs, preserves standalone identity, and retains its own EAS binding', () => {
    const androidId = 'ca-app-pub-1234567890123456~1234567890';
    const iosAppId = 'ca-app-pub-1234567890123456~[PHONE]';
    const config = effectiveConfig('production', androidId, iosAppId);
    const ads = pluginOptions(config);
    expect(ads).toMatchObject({ androidAppId: androidId, iosAppId });
    expect(config).toMatchObject({
      slug: 'marble-universe-volume-2', scheme: 'marbleuniverse2',
      android: { package: 'com.onyxmoon.marbleuniverse.volume2' },
      ios: { bundleIdentifier: 'com.onyxmoon.marbleuniverse.volume2' },
    });
    expect(config.owner).toBe('jatgp');
    expect(config.extra?.eas?.projectId).toMatch(/^[0-9a-f-]{36}$/);
    expect(config.extra?.eas?.projectId).not.toBe('232806ee-2b2d-45c1-b1e4-db1a8bd0e708');
    expect(config.updates?.url).toBe(`https://u.expo.dev/${config.extra.eas.projectId}`);
  });

  it('fails safely to sample IDs when production IDs are missing', () => {
    const ads = pluginOptions(effectiveConfig('production'));
    expect(ads).toMatchObject({ androidAppId: androidSample, iosAppId: iosSample });
  });
});
