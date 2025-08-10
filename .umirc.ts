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
        { path: '/user/list', component: '@/pages/user/list/index' },
        { path: '/sales', component: '@/pages/sales/index' },
        { path: '/tiktok', component: '@/pages/tiktok/index' },
        { path: '/microsoft', component: '@/pages/microsoft/index' },
        { path: '/snapchat', component: '@/pages/snapchat/index' },
        { path: '/media', component: '@/pages/media/index' },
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
