# 技术设计: 购物网站用户端原型

## 技术方案
### 核心技术
- React 18
- Vite
- TypeScript
- Tailwind CSS 3
- React Router v6
- lucide-react

### 实现要点
- 使用 `src/data` 维护商品、轮播、分类等假数据，并提供查询辅助方法。
- 使用 `CartContext` + `useReducer` 管理购物车，借助 `localStorage` 持久化。
- 页面分层为 `layout`、`components`、`pages`、`context`、`hooks`、`utils`，减少页面内重复逻辑。
- 通过自定义 Toast 和按钮动画完成加购、删除、结算反馈。
- 使用 Tailwind 响应式类和自定义 CSS 变量实现统一现代化视觉。

## 架构设计
```mermaid
flowchart TD
    A[main.tsx] --> B[App.tsx]
    B --> C[AppLayout]
    C --> D[HomePage]
    C --> E[ProductsPage]
    C --> F[ProductDetailPage]
    C --> G[CartPage]
    D --> H[HomeHero / ProductCard]
    E --> I[Filters / Pagination]
    F --> J[Gallery / Tabs / Recommendations]
    G --> K[CartSummary / CartItemRow]
    C --> L[CartProvider]
    C --> M[ToastProvider]
    L --> N[localStorage]
    D --> O[src/data/products.ts]
    E --> O
    F --> O
    G --> O
```

## 架构决策 ADR
### ADR-001: 采用 React Context 管理购物车并使用 localStorage 持久化
**上下文:** 项目无需引入后端，但要求购物车状态跨页面共享且刷新不丢失。  
**决策:** 使用 `React Context + useReducer` 维护购物车状态，并在状态变化时同步到 `localStorage`。  
**理由:** 依赖少、可读性高，足以覆盖当前原型规模。  
**替代方案:** Zustand → 拒绝原因: 当前项目规模中等，引入额外状态库收益有限。  
**影响:** 需要集中封装 action 和选择器，但页面接入方式简单统一。  

### ADR-002: 使用本地 Mock 数据驱动完整购物流程
**上下文:** 用户明确要求不接后端，所有数据通过 JSON 数组或状态管理维护。  
**决策:** 将商品、轮播、分类等数据集中在 `src/data`，通过纯前端过滤和查询实现页面逻辑。  
**理由:** 方便复用、易于后续替换成真实接口。  
**替代方案:** 在每个页面内硬编码数据 → 拒绝原因: 难以维护且不利于一致性。  
**影响:** 需要定义清晰的数据模型与辅助方法。  

## API设计
暂无远程 API；本次变更仅设计本地数据访问与浏览器存储读写。

## 数据模型
```sql
Product(id, name, price, originalPrice, sales, stock, category, description, images, colors, sizes, specs, tags)
CartItem(productId, quantity, selected, color, size)
Banner(id, title, subtitle, image, href)
```

## 安全与性能
- **安全:** 不保存密钥、支付凭证和个人信息；结算仅为前端提示；本地存储数据做 JSON 容错解析。
- **性能:** 首页和列表页使用骨架屏、分页渲染和图片懒加载；购物车计算通过选择器集中处理。

## 测试与部署
- **测试:** 以 `npm run build` 作为阻断性验证，手动检查核心路由和加购流程。
- **部署:** 开发环境使用 `npm run dev` 启动；静态构建使用 `npm run build` 和 `npm run preview`。
