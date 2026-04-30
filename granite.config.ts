import { appsInToss } from '@apps-in-toss/framework/plugins';
import { router } from '@granite-js/plugin-router';
import { hermes } from '@granite-js/plugin-hermes';
import { defineConfig } from '@granite-js/react-native/config';

export default defineConfig({
  scheme: 'intoss',
  appName: 'sendmiss',
  plugins: [
    router(),
    hermes(),
    appsInToss({
      brand: {
        displayName: '착오송금 - 잘못보냈어요',
        primaryColor: '#3D8BFD',
        // TODO(deploy): 토스 콘솔에 assets/icon.png 업로드 후 발급되는 CDN URL로 교체하세요.
        icon: 'https://static.toss.im/icons/png/4x/icon-person-man.png',
      },
      permissions: [],
    }),
  ],
});
