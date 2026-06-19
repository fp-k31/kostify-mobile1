import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kel31ubp.kostify',
  appName: 'Kostify',
  webDir: 'www',
  server: { androidScheme: 'https' },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: false,
      launchFadeOutDuration: 350,
      backgroundColor: '#020817',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true
    },
    StatusBar: { style: 'LIGHT', backgroundColor: '#020817', overlaysWebView: false },
    Keyboard: { resize: 'body', style: 'DARK', resizeOnFullScreen: true }
  }
};
export default config;
