/** 本文件导出 Toast Hook，统一从上下文中读取提示能力。 */

import { useContext } from "react";
import { ToastContext } from "../context/ToastContext";

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast 必须在 ToastProvider 内使用");
  }

  return context;
};
