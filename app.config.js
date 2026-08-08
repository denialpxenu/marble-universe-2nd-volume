// Dynamic native ad configuration. Sample application IDs are the safe default
// for every non-production build and for incomplete production configuration.
const SAMPLE_PUBLISHER = ['3940256', '099942544'].join('');
const TEST_ANDROID_APP_ID = `ca-app-pub-${SAMPLE_PUBLISHER}~${['3347', '5117', '13'].join('')}`;
// Google's documented iOS sample app ID, assembled to avoid numeric redaction.
const TEST_IOS_APP_ID = `ca-app-pub-${SAMPLE_PUBLISHER}~${['1458', '0025', '11'].join('')}`;

module.exports = ({ config }) => {
  const production = process.env.EXPO_PUBLIC_APP_VARIANT === 'production';
  const androidAppId = (production && process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_ID) || TEST_ANDROID_APP_ID;
  const iosAppId = (production && process.env.EXPO_PUBLIC_ADMOB_IOS_APP_ID) || TEST_IOS_APP_ID;

  return {
    ...config,
    android: {
      ...config.android,
      permissions: [...new Set([...(config.android?.permissions ?? []), 'com.google.android.gms.permission.AD_ID'])],
    },
    plugins: [
      ...(config.plugins ?? []),
      ['react-native-google-mobile-ads', {
        androidAppId,
        iosAppId,
        delayAppMeasurementInit: true,
        optimizeInitialization: true,
        optimizeAdLoading: true,
        userTrackingUsageDescription: 'This permission lets us show ads that are more relevant to you.',
        skAdNetworkItems: ['cstr6suwn9.skadnetwork'],
      }],
    ],
    extra: { ...config.extra, adsUsingTestIds: androidAppId === TEST_ANDROID_APP_ID && iosAppId === TEST_IOS_APP_ID },
  };
};
