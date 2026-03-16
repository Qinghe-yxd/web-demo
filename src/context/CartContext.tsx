/** 本文件封装购物车全局状态、持久化和价格汇总，供全站统一访问。 */
/* eslint-disable react-refresh/only-export-components */

import { createContext, useCallback, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { productIndex } from "../data/storefront";
import { useToast } from "../hooks/useToast";
import { buildCartLineId, createOrderId, readCartItems, writeCartItems } from "../utils/cart";
import type { CartItem, CartLine, Product } from "../types/store";

type CartAction =
  | { type: "add"; payload: CartItem }
  | { type: "updateQuantity"; payload: { id: string; quantity: number } }
  | { type: "remove"; payload: { id: string } }
  | { type: "toggle"; payload: { id: string } }
  | { type: "toggleAll"; payload: { selected: boolean } }
  | { type: "clear" }
  | { type: "checkout" };

interface AddToCartPayload {
  product: Product;
  quantity: number;
  color: string;
  size: string;
  campaign?: string;
  unitPrice?: number;
}

interface CartContextValue {
  items: CartItem[];
  lines: CartLine[];
  cartCount: number;
  selectedCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  highlightedLineId: string | null;
  addItem: (payload: AddToCartPayload) => string;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  toggleItem: (id: string) => void;
  toggleAll: (selected: boolean) => void;
  clearCart: () => void;
  checkoutSelected: () => string | null;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);

const cartReducer = (state: CartItem[], action: CartAction) => {
  switch (action.type) {
    case "add": {
      const existing = state.find((item) => item.id === action.payload.id);

      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                quantity: item.quantity + action.payload.quantity,
                selected: true,
              }
            : item,
        );
      }

      return [action.payload, ...state];
    }

    case "updateQuantity":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item,
      );

    case "remove":
      return state.filter((item) => item.id !== action.payload.id);

    case "toggle":
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, selected: !item.selected } : item,
      );

    case "toggleAll":
      return state.map((item) => ({ ...item, selected: action.payload.selected }));

    case "clear":
      return [];

    case "checkout":
      return state.filter((item) => !item.selected);

    default:
      return state;
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { showToast } = useToast();
  const [items, dispatch] = useReducer(cartReducer, [], readCartItems);
  const [highlightedLineId, setHighlightedLineId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    writeCartItems(items);
  }, [items]);

  useEffect(
    () => () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const highlightLine = useCallback((lineId: string) => {
    setHighlightedLineId(lineId);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => setHighlightedLineId(null), 500);
  }, []);

  const addItem = useCallback(
    ({ product, quantity, color, size, campaign, unitPrice }: AddToCartPayload) => {
      const lineId = buildCartLineId(product.id, color, size, campaign);

      dispatch({
        type: "add",
        payload: {
          id: lineId,
          productId: product.id,
          quantity,
          selected: true,
          color,
          size,
          campaign,
          unitPrice,
        },
      });

      highlightLine(lineId);
      showToast({
        tone: "success",
        title: "已加入购物车",
        description: `${product.name} × ${quantity} 已加入购物车`,
      });

      return lineId;
    },
    [highlightLine, showToast],
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      dispatch({ type: "updateQuantity", payload: { id, quantity } });
      highlightLine(id);
      showToast({
        title: "数量已更新",
        description: `当前购买数量已调整为 ${Math.max(1, quantity)} 件`,
      });
    },
    [highlightLine, showToast],
  );

  const removeItem = useCallback(
    (id: string) => {
      dispatch({ type: "remove", payload: { id } });
      showToast({
        tone: "warning",
        title: "商品已移除",
        description: "该商品已从购物车中删除",
      });
    },
    [showToast],
  );

  const toggleItem = useCallback((id: string) => {
    dispatch({ type: "toggle", payload: { id } });
  }, []);

  const toggleAll = useCallback((selected: boolean) => {
    dispatch({ type: "toggleAll", payload: { selected } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "clear" });
    showToast({
      tone: "warning",
      title: "购物车已清空",
      description: "所有商品已从购物车中移除",
    });
  }, [showToast]);

  const lines = useMemo<CartLine[]>(
    () =>
      items
        .map((item) => {
          const product = productIndex[item.productId];
          if (!product) {
            return null;
          }

          return {
            ...item,
            product,
            lineTotal: (item.unitPrice ?? product.price) * item.quantity,
          };
        })
        .filter((line): line is CartLine => Boolean(line)),
    [items],
  );

  const cartCount = useMemo(
    () => lines.reduce((total, line) => total + line.quantity, 0),
    [lines],
  );

  const selectedCount = useMemo(
    () => lines.filter((line) => line.selected).reduce((total, line) => total + line.quantity, 0),
    [lines],
  );

  const subtotal = useMemo(
    () =>
      lines
        .filter((line) => line.selected)
        .reduce((total, line) => total + line.lineTotal, 0),
    [lines],
  );

  const shippingFee = 0;
  const total = subtotal + shippingFee;

  const checkoutSelected = useCallback(() => {
    const selectedItems = items.filter((item) => item.selected);

    if (!selectedItems.length) {
      showToast({
        tone: "warning",
        title: "请先勾选商品",
        description: "至少选择一件商品后再进行结算",
      });
      return null;
    }

    const orderId = createOrderId();
    dispatch({ type: "checkout" });
    showToast({
      tone: "success",
      title: "订单提交成功",
      description: `订单号：${orderId}`,
    });
    return orderId;
  }, [items, showToast]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      lines,
      cartCount,
      selectedCount,
      subtotal,
      shippingFee,
      total,
      highlightedLineId,
      addItem,
      updateQuantity,
      removeItem,
      toggleItem,
      toggleAll,
      clearCart,
      checkoutSelected,
    }),
    [
      addItem,
      cartCount,
      checkoutSelected,
      clearCart,
      highlightedLineId,
      items,
      lines,
      removeItem,
      selectedCount,
      shippingFee,
      subtotal,
      toggleAll,
      toggleItem,
      total,
      updateQuantity,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
