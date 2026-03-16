/** 本文件封装数量增减控件，统一详情页与购物车页的数量操作体验。 */

import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  compact?: boolean;
}

const QuantityStepper = ({ value, onDecrease, onIncrease, compact = false }: QuantityStepperProps) => (
  <div
    className={`inline-flex items-center rounded-full border border-slate-200 bg-white shadow-sm ${
      compact ? "gap-2 px-2 py-1" : "gap-3 px-2.5 py-2"
    }`}
  >
    <button
      type="button"
      onClick={onDecrease}
      className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
      aria-label="减少数量"
    >
      <Minus className="h-4 w-4" />
    </button>
    <span className={`${compact ? "min-w-6 text-sm" : "min-w-8 text-base"} text-center font-semibold text-slate-900`}>
      {value}
    </span>
    <button
      type="button"
      onClick={onIncrease}
      className="rounded-full bg-slate-950 p-2 text-white transition hover:bg-orange-500"
      aria-label="增加数量"
    >
      <Plus className="h-4 w-4" />
    </button>
  </div>
);

export default QuantityStepper;
