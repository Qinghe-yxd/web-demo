/** 本文件提供兜底 404 页面，避免用户访问未知路由时出现空白界面。 */

import EmptyState from "../components/ui/EmptyState";

const NotFoundPage = () => (
  <EmptyState
    title="页面不存在"
    description="当前路由没有对应页面，可以回到首页重新开始浏览。"
    actionLabel="返回首页"
    actionHref="/"
  />
);

export default NotFoundPage;
