# Cursor Rules - Umi + React + Ant Design v4

## 技术栈约束
- **前端框架**: 使用 Umi + React
- **UI 组件库**: 强制使用 Ant Design v4 版本
- **布局要求**: 顶部导航栏 + 底部左侧菜单栏 + 右侧内容区
- **项目初始化**: 如果项目为空，自动创建完整的 Umi + React 项目结构

## 强制使用 Ant Design v4 组件规则

### 核心约束
- **严格限制**: 所有生成的页面和组件必须使用 Ant Design v4 版本的组件
- **版本锁定**: 使用 antd@^4.24.16 (最新的 v4 版本)
- **禁止使用**: 不得使用 Ant Design v5 的任何组件或 API

### 导入规范
```javascript
// ✅ 正确的导入方式
import { Button, Input, Form, Table, Modal, DatePicker } from 'antd';
import { FormInstance } from 'antd/lib/form';
```

### 组件使用规范

#### 表单组件 (Form)
```javascript
// ✅ Ant Design v4 表单写法
const [form] = Form.useForm();

<Form form={form} onFinish={onFinish}>
  <Form.Item name="username" label="用户名" rules={[{ required: true }]}>
    <Input />
  </Form.Item>
</Form>
```

#### 模态框 (Modal)
```javascript
// ✅ v4 模态框用法
<Modal
  title="标题"
  visible={visible}
  onOk={handleOk}
  onCancel={handleCancel}
  okText="确定"
  cancelText="取消"
>
  <p>模态框内容</p>
</Modal>
```

## Umi 框架使用规范

### 项目结构
```
src/
├── pages/           # 页面组件
├── components/      # 公共组件
├── layouts/         # 布局组件
├── models/          # 数据模型 (dva)
├── services/        # API 服务
└── utils/           # 工具函数
```

## 布局设计规范

### 主布局结构
- **顶部导航栏**: 固定在顶部，包含 Logo、菜单折叠按钮、用户信息
- **左侧菜单栏**: 支持最多两层菜单结构，可折叠，与路由对应
- **右侧内容区**: 主要内容展示区域，包含面包屑导航
- **响应式设计**: 小屏幕自动折叠菜单

## Modal 弹框开发规范

### 强制使用 Modal 弹框的场景
- **详情页面**: 所有详情查看功能必须使用 Modal 弹框形式
- **新建页面**: 所有新增功能必须使用 Modal 弹框形式
- **编辑页面**: 所有编辑功能必须使用 Modal 弹框形式
- **确认操作**: 删除、批量操作等确认对话框

### 禁止的页面跳转模式
- ❌ 不使用独立的路由页面进行详情查看
- ❌ 不使用独立的路由页面进行新增操作
- ❌ 不使用独立的路由页面进行编辑操作
- ❌ 不使用 Drawer 组件替代 Modal（除非特殊需求）

## 检查清单
在生成任何页面或组件时，请确认：
- [ ] 使用 Umi + React 技术栈
- [ ] 遵循指定的项目结构
- [ ] 实现顶部导航 + 左侧菜单 + 右侧内容的布局
- [ ] 使用 Ant Design v4 组件
- [ ] 支持响应式设计
- [ ] 详情、新建、编辑功能使用 Modal 弹框形式
- [ ] 代码具有完整的 TypeScript 类型定义

## 项目脚手架代码模板

### package.json
```json
{
  "name": "umi-react-antd4-project",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "umi build",
    "dev": "umi dev",
    "start": "umi dev",
    "postinstall": "umi generate tmp"
  },
  "dependencies": {
    "umi": "^3.5.41",
    "react": "^17.0.2",
    "react-dom": "^17.0.2",
    "antd": "^4.24.16",
    "@ant-design/icons": "^4.8.0",
    "moment": "^2.29.4"
  },
  "devDependencies": {
    "@umijs/preset-react": "^1.8.31",
    "@umijs/test": "^3.5.41",
    "@umijs/yorkie": "^2.0.5"
  }
}
```

### .umirc.ts
```typescript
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
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "esnext",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "baseUrl": "./",
    "paths": {
      "@/*": ["src/*"],
      "@@/*": ["src/.umi/*"]
    }
  },
  "include": ["src/**/*", ".umirc.ts"],
  "exclude": ["node_modules", "dist"]
}
```

## 创建指令
当项目为空时，按以下顺序创建文件：
1. 创建 package.json
2. 创建 .umirc.ts
3. 创建 tsconfig.json
4. 创建 src/layouts/index.tsx (使用标准布局代码)
5. 创建 src/pages/index.tsx
6. 创建 src/pages/dashboard/index.tsx
7. 创建其他必要的页面和目录结构
