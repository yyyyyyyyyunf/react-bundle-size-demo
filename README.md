# React SSR 演示项目

这是一个用于演示服务端渲染（SSR）概念的 React 应用示例。项目展示了不同的渲染模式及其对性能的影响。

## 项目概述

本项目是一个任务管理系统，使用 React + Vite + Hono 构建，演示了以下渲染模式：

- **客户端渲染（CSR）**：传统的 SPA 模式，所有内容在浏览器中渲染
- **服务端渲染（SSR）**：在服务器端预渲染 HTML，然后发送给客户端
- **静态站点生成（SSG）**：构建时预生成所有页面的 HTML

## 技术栈

- **React 18** - UI 框架
- **Vite** - 构建工具和开发服务器
- **Hono** - 轻量级 Web 框架
- **Tailwind CSS** - 样式框架
- **Radix UI** - 无障碍 UI 组件库
- **TypeScript** - 类型安全

## 安装依赖

使用 pnpm 安装依赖：

```bash
pnpm install
```

## 运行项目

### 开发模式（客户端渲染）

```bash
pnpm dev
```

启动 Vite 开发服务器，默认运行在 `http://localhost:1234`

### 构建项目

```bash
pnpm build
```

构建生产版本，输出到 `dist` 目录

### 构建静态站点（SSG）

```bash
pnpm build:ssg
```

构建并预生成所有路由的静态 HTML 文件：
- `dist/index.html` - 首页
- `dist/login.html` - 登录页
- `dist/settings.html` - 设置页

### 启动生产服务器

```bash
pnpm start
```

启动 SSR 服务器，默认运行在 `http://localhost:3000`

## 渲染模式对比

### 客户端渲染（CSR）

- **优点**：交互流畅，服务器压力小
- **缺点**：首屏空白时间长，SEO 不友好
- **适用场景**：内部工具、管理后台

### 服务端渲染（SSR）

- **优点**：首屏内容立即可见，SEO 友好
- **缺点**：服务器压力大，需要 Node.js 运行时
- **适用场景**：内容型网站、需要 SEO 的应用

### 静态站点生成（SSG）

- **优点**：性能最佳，可以部署到 CDN，SEO 友好
- **缺点**：构建时间长，不适合频繁更新的内容
- **适用场景**：博客、文档网站、营销页面

## 项目结构

```
react-ssr-intro-demo/
├── pages/                 # 页面组件
├── components/           # 业务组件
├── widgets/              # UI 组件库
├── icons/                # 图标组件
├── utils/                # 工具函数
├── data/                 # 数据文件
├── server/               # 服务器代码
│   ├── index.ts          # SSR 服务器
│   ├── pre-render.ts     # 预渲染逻辑
│   ├── generate-static-pages.ts  # 静态页面生成
│   └── pre-rendering-index.ts    # 预渲染索引服务器
├── App.tsx               # 根组件（支持 SSR）
├── main.tsx              # 客户端入口
├── index.css             # 全局样式
├── index.html            # HTML 模板
├── dist/                 # 构建输出目录
└── package.json          # 项目配置
```

## 启用 SSR

在 `server/index.ts` 中，取消注释以下行来启用 SSR：

```typescript
// 取消注释下面这行来启用 SSR
return c.html(preRenderApp(html, c.req.path));
```

## 性能对比

| 指标 | CSR | SSR | SSG |
|------|-----|-----|-----|
| 首屏时间 | 慢 | 快 | 最快 |
| 交互响应 | 快 | 快 | 快 |
| SEO | 差 | 好 | 最好 |
| 服务器压力 | 低 | 高 | 低 |
| 部署复杂度 | 低 | 中 | 低 |

## 注意事项

1. SSR 模式需要在 Node.js 环境中运行
2. SSG 模式适合内容相对静态的应用
3. 可以根据实际需求选择合适的渲染模式
4. 生产环境建议使用专业的 SSR 框架（如 Next.js、Remix）

## 许可证

MIT

