# Northstar Storefront

基于 React 18 + Vite + TypeScript + Tailwind CSS 的购物网站用户端原型。

## 一键运行

```bash
npm install
npm run dev
```

其他命令:

```bash
npm run build
npm run preview
npm run lint
```

## 已实现能力

- 首页 `/`：导航栏、搜索框、分类入口、轮播图、12 个推荐商品卡片
- 首页新增妇女节活动卡片：可一键进入女性商品专场
- 商品列表页 `/products`：实时搜索、分类筛选、价格区间、排序、分页
- 女性商品专场：女性精选商品 8 折，折后价高亮显示
- 商品详情页 `/product/:id`：多图切换、规格选择、数量调整、详情/参数/评价 Tab、推荐商品
- 购物车页 `/cart`：勾选、改数量、删除、清空、总价计算、模拟订单成功弹窗
- 全局购物车：React Context + `localStorage` 持久化
- 反馈体验：Toast 提示、数量抖动动画、骨架屏、桌面/移动端响应式

## 项目结构

```text
src/
├── components/
│   ├── cart/           # 购物车行项目卡片
│   ├── home/           # 首页轮播
│   ├── layout/         # 导航栏与应用布局
│   ├── product/        # 详情页图集与 Tab
│   └── ui/             # 商品卡片、骨架屏、空状态、数量控件
├── context/            # Toast 与购物车 Provider
├── data/               # 轮播、分类、商品 Mock 数据
├── hooks/              # useCart / useToast / usePageSkeleton
├── pages/              # 首页、列表页、详情页、购物车页、404
├── types/              # Product / CartItem / Banner 类型
├── utils/              # 金额格式化、购物车工具
├── App.tsx             # 路由入口
├── main.tsx            # BrowserRouter + Provider 挂载
└── index.css           # Tailwind 入口与全局视觉样式
```

## Mock 数据

- 商品、分类和轮播数据集中在 [src/data/storefront.ts](./src/data/storefront.ts)
- 当前内置 24 个商品，满足首页推荐、列表分页和详情推荐所需

## 验证

- `npm run lint`
- `npm run build`
