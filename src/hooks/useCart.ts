/** 本文件导出购物车 Hook，简化页面与组件的调用方式。 */

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart 必须在 CartProvider 内使用");
  }

  return context;
};
