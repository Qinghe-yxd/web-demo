/** 本文件提供页面骨架屏延迟逻辑，让首次进入页面时的加载反馈更统一。 */

import { useEffect, useState } from "react";

export const usePageSkeleton = (delay = 420) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  return loading;
};
