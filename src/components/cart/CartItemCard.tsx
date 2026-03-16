/** 本文件封装购物车行项目卡片，统一勾选、改数量和删除的交互表现。 */

import { Trash2 } from "lucide-react";
import { isWomenDayCampaign } from "../../data/storefront";
import type { CartLine } from "../../types/store";
import { formatCurrency } from "../../utils/currency";
import QuantityStepper from "../ui/QuantityStepper";

interface CartItemCardProps {
  line: CartLine;
  highlighted: boolean;
  onToggle: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItemCard = ({
  line,
  highlighted,
  onToggle,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemCardProps) => {
  const isCampaignLine = isWomenDayCampaign(line.campaign);
  const regularLineTotal = line.product.price * line.quantity;

  return (
    <article
      className={`rounded-[30px] border border-white/70 bg-white/90 p-4 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur transition ${
        highlighted ? "shake-soft ring-2 ring-orange-200" : ""
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <label className="mt-1 flex shrink-0 items-start">
          <input
            type="checkbox"
            checked={line.selected}
            onChange={onToggle}
            className="mt-2 h-5 w-5 rounded border-slate-300 text-orange-500 focus:ring-orange-400"
          />
        </label>
        <img src={line.product.images[0]} alt={line.product.name} className="h-28 w-full rounded-[24px] object-cover sm:w-28" />

        <div className="flex-1">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{line.product.category}</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-950">{line.product.name}</h3>
              <p className="mt-2 text-sm text-slate-500">
                {line.color} / {line.size} / 库存 {line.product.stock}
              </p>
              {isCampaignLine ? (
                <p className="mt-2 inline-flex rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                  妇女节活动价已生效
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-2 self-start rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
              删除
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <QuantityStepper value={line.quantity} onDecrease={onDecrease} onIncrease={onIncrease} compact />
            <div className="text-right">
              {isCampaignLine ? (
                <>
                  <p className="text-sm text-slate-400 line-through">{formatCurrency(regularLineTotal)}</p>
                  <p className="mt-1 text-lg font-bold text-rose-600">{formatCurrency(line.lineTotal)}</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-slate-400 line-through">{formatCurrency(line.product.originalPrice)}</p>
                  <p className="mt-1 text-lg font-bold text-slate-950">{formatCurrency(line.lineTotal)}</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CartItemCard;
