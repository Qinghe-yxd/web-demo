# 项目技术约定

---

## 技术栈
- **核心:** TypeScript 5 / React 18 / Vite 7 / Tailwind CSS 3
- **路由:** React Router v6
- **状态管理:** React Context + localStorage 持久化

---

## 开发约定
- **代码规范:** 组件优先使用函数式写法，公共状态聚合在 `src/context`，假数据集中在 `src/data`。
- **命名约定:** React 组件使用 PascalCase，Hooks 使用 `useXxx`，工具函数使用 camelCase。

---

## 错误与日志
- **策略:** 使用空状态、Toast 提示和页面级兜底文案呈现可恢复错误。
- **日志:** 开发环境仅保留必要的 `console.error`，避免无意义调试输出。

---

## 测试与流程
- **测试:** 当前以 `npm run lint` 与 `npm run build` 作为阻断性验证，后续可补充 Vitest 与 React Testing Library。
- **提交:** 采用语义化提交前缀，例如 `feat:`、`fix:`、`docs:`。
