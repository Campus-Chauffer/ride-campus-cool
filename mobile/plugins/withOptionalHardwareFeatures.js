const { withAndroidManifest } = require('@expo/config-plugins');

// Expo's Android build auto-infers <uses-feature android:required="true">
// for android.hardware.screen.portrait (from this app's `orientation:
// "portrait"` setting) and android.hardware.wifi (from
// @react-native-community/netinfo's ACCESS_WIFI_STATE permission). Required
// features block installs on devices that don't support them — foldables,
// Android XR, Chromebooks/desktop mode, some tablets — even though this app
// works fine without either. This explicitly marks both optional instead.
function withOptionalHardwareFeatures(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults.manifest;
    if (!manifest['uses-feature']) {
      manifest['uses-feature'] = [];
    }

    const featuresToRelax = ['android.hardware.screen.portrait', 'android.hardware.wifi'];

    for (const name of featuresToRelax) {
      const existing = manifest['uses-feature'].find((f) => f.$ && f.$['android:name'] === name);
      if (existing) {
        existing.$['android:required'] = 'false';
      } else {
        manifest['uses-feature'].push({ $: { 'android:name': name, 'android:required': 'false' } });
      }
    }

    return config;
  });
}

module.exports = withOptionalHardwareFeatures;
