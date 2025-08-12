import { defineConfig } from 'umi';

export default defineConfig({
  nodeModulesTransform: {
    type: 'none',
  },
  routes: [
    {
      path: '/',
      component: '@/layouts/index',
      routes: [
        { path: '/', redirect: '/dashboard' },
        { path: '/dashboard', component: '@/pages/dashboard/index' },
        { 
          path: '/account', 
          routes: [
            { path: '/account/application', component: '@/pages/account/application/index' },
            { path: '/account/records', component: '@/pages/account/records/index' },
          ]
        },
        { path: '/quota', component: '@/pages/quota/index' },
        { path: '/accounts', component: '@/pages/accounts/index' },
        { path: '/enterprise', component: '@/pages/enterprise/index' },
      ],
    },
  ],
  fastRefresh: {},
  antd: {
    dark: false,
    compact: false,
  },
  dva: {
    hmr: true,
  },
});
