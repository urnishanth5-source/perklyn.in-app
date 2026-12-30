import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.perklyn.app',
  appName: 'Perklyn',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    hostname: 'perklyn.app',
    allowNavigation: [
      '*.supabase.co',
      'sdk.cashfree.com',
      'api.cashfree.com',
      'payments.cashfree.com',
    ],
  },
  android: {
    backgroundColor: '#032c25',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
