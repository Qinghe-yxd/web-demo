/** 本文件实现购物车页，支持勾选、数量修改、删除、清空和模拟结算。 */

import { CheckCheck, ShoppingBag, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CartItemCard from "../components/cart/CartItemCard";
import EmptyState from "../components/ui/EmptyState";
import PageSkeleton from "../components/ui/PageSkeleton";
import { useCart } from "../hooks/useCart";
import { usePageSkeleton } from "../hooks/usePageSkeleton";
import { formatCurrency } from "../utils/currency";

const CartPage = () => {
  const loading = usePageSkeleton();
  const {
    lines,
    selectedCount,
    subtotal,
    shippingFee,
    total,
    highlightedLineId,
    updateQuantity,
    removeItem,
    toggleItem,
    toggleAll,
    clearCart,
    checkoutSelected,
  } = useCart();
  const [orderId, setOrderId] = useState<string | null>(null);

  const allSelected = useMemo(() => lines.length > 0 && lines.every((line) => line.selected), [lines]);

  if (loading) {
    return <PageSkeleton variant="cart" />;
  }

  if (!lines.length) {
    return (
      <EmptyState
        title="购物车还是空的"
        description="从首页、列表页或详情页加入商品后，这里会自动同步，并且刷新页面也不会丢失。"
        actionLabel="去逛商品"
        actionHref="/products"
      />
    );
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.4fr_0.72fr]">
      <section className="space-y-5">
        <div className="flex flex-col gap-3 rounded-[30px] border border-white/70 bg-white/90 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500">已选 {selectedCount} 件商品参与结算</p>
            <h1 className="mt-2 font-display text-3xl text-slate-950">购物车</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => toggleAll(!allSelected)}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            >
              <CheckCheck className="h-4 w-4" />
              {allSelected ? "取消全选" : "全选商品"}
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
              清空购物车
            </button>
          </div>
        </div>

        {lines.map((line) => (
          <CartItemCard
            key={line.id}
            line={line}
            highlighted={highlightedLineId === line.id}
            onToggle={() => toggleItem(line.id)}
            onIncrease={() => updateQuantity(line.id, line.quantity + 1)}
            onDecrease={() => updateQuantity(line.id, Math.max(1, line.quantity - 1))}
            onRemove={() => removeItem(line.id)}
          />
        ))}
      </section>

      <aside className="xl:sticky xl:top-28 xl:self-start">
        <div className="rounded-[34px] border border-white/70 bg-white/92 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.1)] backdrop-blur">
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">
            <ShoppingBag className="h-4 w-4" />
            Order Summary
          </div>

          <h2 className="mt-5 font-display text-3xl text-slate-950">结算概览</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>商品小计</span>
              <span className="font-semibold text-slate-950">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>运费</span>
              <span className="font-semibold text-slate-950">{formatCurrency(shippingFee)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>优惠</span>
              <span className="font-semibold text-emerald-600">已包含在活动价中</span>
            </div>
          </div>

          <div className="mt-6 rounded-[28px] bg-slate-950 p-5 text-white">
            <p className="text-sm text-white/70">订单总计</p>
            <p className="mt-2 font-display text-4xl">{formatCurrency(total)}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              const nextOrderId = checkoutSelected();
              if (nextOrderId) {
                setOrderId(nextOrderId);
              }
            }}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-orange-500 px-5 py-4 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            去结算
          </button>

          <Link
            to="/products"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-600"
          >
            继续逛商品
          </Link>
        </div>
      </aside>

      {orderId ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white p-7 shadow-[0_28px_80px_rgba(15,23,42,0.28)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
                  Success
                </p>
                <h3 className="mt-4 font-display text-3xl text-slate-950">订单提交成功</h3>
              </div>
              <button
                type="button"
                onClick={() => setOrderId(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
                aria-label="关闭订单弹窗"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              当前为前端演示流程，已按要求返回模拟下单成功提示。
            </p>
            <div className="mt-6 rounded-[24px] bg-slate-50 p-5">
              <p className="text-sm text-slate-500">订单号</p>
              <p className="mt-2 text-2xl font-bold text-slate-950">{orderId}</p>
            </div>
            <button
              type="button"
              onClick={() => setOrderId(null)}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-orange-500"
            >
              我知道了
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default CartPage;
