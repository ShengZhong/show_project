# 中枢业务平台

基于 Umi + React + Ant Design v4 构建的企业级业务管理平台。

## 技术栈

- **前端框架**: Umi 3.x + React 17
- **UI组件库**: Ant Design 4.x
- **开发语言**: TypeScript
- **构建工具**: Umi
- **包管理**: npm/yarn

## 项目结构

```
src/
├── components/          # 公共组件
├── layouts/            # 布局组件
│   └── index.tsx      # 主布局
├── pages/              # 页面组件
│   ├── dashboard/      # 仪表盘
│   ├── user/           # 用户管理
│   │   └── list/      # 用户列表
│   ├── sales/          # 销售管理
│   ├── tiktok/         # TikTok开户
│   ├── microsoft/      # Microsoft开户
│   ├── snapchat/       # Snapchat开户
│   └── media/          # 媒体资产
├── services/            # API服务
├── utils/               # 工具函数
└── models/              # 数据模型
```

## 主要功能

### 1. 用户管理
- 用户列表展示
- 用户信息搜索筛选
- 添加新用户
- 用户详情查看
- 用户信息编辑
- 用户认领/管理/冻结操作
- 数据导出功能

### 2. 仪表盘
- 数据统计展示
- 用户来源分布
- 财务状态分布
- 最近活动记录

### 3. 系统布局
- 顶部导航栏
- 左侧菜单栏（可折叠）
- 响应式设计
- 面包屑导航

## 开发规范

### 组件开发
- 所有组件必须使用 TypeScript
- 使用函数式组件 + Hooks
- 遵循 Ant Design v4 组件规范
- 禁止使用 Ant Design v5 特性

### 状态管理
- 使用 React Hooks 管理组件状态
- 复杂状态考虑使用 dva 或 Redux

### 路由配置
- 使用 Umi 的配置式路由
- 支持路由懒加载

### 样式规范
- 使用 Ant Design 内置样式
- 自定义样式使用 CSS-in-JS 或 CSS Modules
- 响应式设计，支持移动端

## 快速开始

### 安装依赖
```bash
npm install
# 或
yarn install
```

### 开发模式
```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本
```bash
npm run build
# 或
yarn build
```

## 开发注意事项

1. **Ant Design v4 兼容性**: 严格使用 v4 版本，不要使用 v5 的新特性
2. **Modal 使用**: 详情、新增、编辑功能必须使用 Modal，禁止使用页面跳转
3. **响应式设计**: 所有页面和组件都要支持响应式布局
4. **TypeScript**: 所有组件和函数都要有完整的类型定义
5. **错误处理**: 统一的错误处理和用户提示

## 部署说明

项目构建完成后，将 `dist` 目录部署到 Web 服务器即可。

## 许可证

MIT License
