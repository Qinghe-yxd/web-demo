# 架构设计

## 总体架构
```mermaid
flowchart TD
    A[React Router] --> B[页面组件 Pages]
    B --> C[通用组件 Components]
    B --> D[购物车上下文 CartContext]
    C --> E[Mock Data]
    D --> F[localStorage]
```

## 技术栈
- **前端:** React 18 + Vite + TypeScript
- **样式:** Tailwind CSS 3 + 自定义 CSS 动效
- **状态:** React Context + `useReducer`
- **图标:** lucide-react

## 核心流程
```mermaid
sequenceDiagram
    participant U as 用户
    participant P as 页面
    participant C as CartContext
    participant S as localStorage
    U->>P: 浏览商品 / 搜索 / 筛选
    U->>P: 加入购物车
    P->>C: dispatch(addItem)
    C->>S: 持久化购物车
    U->>P: 调整数量 / 去结算
    P->>C: dispatch(updateQuantity / checkout)
```

## 重大架构决策
完整的ADR存储在各变更的how.md中，本章节提供索引。

| adr_id | title | date | status | affected_modules | details |
|--------|-------|------|--------|------------------|---------|
| ADR-001 | 采用 React Context 管理购物车并使用 localStorage 持久化 | 2026-03-16 | ✅已采纳 | cart, app-shell | [查看](../history/2026-03/202603161500_storefront/how.md#adr-001-采用-react-context-管理购物车并使用-localstorage-持久化) |
| ADR-002 | 使用本地 Mock 数据驱动完整购物流程 | 2026-03-16 | ✅已采纳 | catalog, mock-data | [查看](../history/2026-03/202603161500_storefront/how.md#adr-002-使用本地-mock-数据驱动完整购物流程) |
