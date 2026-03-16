/** 本文件封装空状态展示，让搜索无结果和空购物车有一致的反馈形式。 */

import { ArrowRight, PackageSearch } from "lucide-react";
import { Link } from "react-router-dom";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

const EmptyState = ({ title, description, actionLabel, actionHref }: EmptyStateProps) => (
  <div className="rounded-[32px] border border-dashed border-slate-300 bg-white/85 px-6 py-14 text-center shadow-[0_12px_36px_rgba(15,23,42,0.08)]">
    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600">
      <PackageSearch className="h-8 w-8" />
    </div>
    <h2 className="mt-5 font-display text-3xl text-slate-950">{title}</h2>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">{description}</p>
    {actionLabel && actionHref ? (
      <Link
        to={actionHref}
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
      >
        {actionLabel}
        <ArrowRight className="h-4 w-4" />
      </Link>
    ) : null}
  </div>
);

export default EmptyState;
