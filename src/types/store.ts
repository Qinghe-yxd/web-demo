/** 本文件定义商城前端的核心数据结构，供页面、状态和假数据统一复用。 */

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  theme: string;
}

export interface ProductSpecMap {
  [key: string]: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  sales: number;
  stock: number;
  category: string;
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  specs: ProductSpecMap;
  rating: number;
  tags: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  selected: boolean;
  color: string;
  size: string;
  campaign?: string;
  unitPrice?: number;
}

export interface CartLine extends CartItem {
  product: Product;
  lineTotal: number;
}

export interface ToastPayload {
  title: string;
  description: string;
  tone?: "success" | "info" | "warning";
}
