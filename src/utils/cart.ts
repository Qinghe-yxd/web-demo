/** 本文件封装购物车行项目标识与本地存储读写，避免业务组件重复处理细节。 */

import type { CartItem } from "../types/store";

const STORAGE_KEY = "web-demo-cart";

export const buildCartLineId = (productId: string, color: string, size: string, campaign?: string) =>
  `${productId}-${color}-${size}-${campaign ?? "default"}`.replace(/\s+/g, "-").toLowerCase();

export const readCartItems = (): CartItem[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("购物车数据读取失败", error);
    return [];
  }
};

export const writeCartItems = (items: CartItem[]) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const createOrderId = () =>
  `${Math.floor(100000 + Math.random() * 900000)}`;
