/** 本文件承载详情页的详情、参数和评价标签页，避免页面主体过于冗长。 */

import { useMemo, useState } from "react";
import type { Product } from "../../types/store";

interface ProductTabsProps {
  product: Product;
}

const tabs = ["详情", "参数", "评价"] as const;

const ProductTabs = ({ product }: ProductTabsProps) => {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("详情");

  const reviews = useMemo(
    () => [
      {
        author: "林夏",
        content: "包装很精致，实际质感和图片一致，颜色比预期更高级。",
      },
      {
        author: "Kiki",
        content: "上脚舒服，或者摆在家里都很有氛围，细节做得比较到位。",
      },
      {
        author: "Frank",
        content: "发货快，客服回复也及时，整体购物体验顺手。",
      },
    ],
    [],
  );

  return (
    <section className="rounded-[34px] border border-white/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "详情" ? (
        <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
          <p>{product.description}</p>
          <p>
            这款商品围绕“看起来轻松、用起来顺手”的方向设计，适合在通勤、居家和周末外出之间自由切换。
            配色克制，细节偏耐看型，适合长期使用。
          </p>
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                {tag}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === "参数" ? (
        <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200">
          <table className="w-full text-left text-sm">
            <tbody>
              {Object.entries(product.specs).map(([key, value]) => (
                <tr key={key} className="border-b border-slate-100 last:border-none">
                  <th className="w-32 bg-slate-50 px-4 py-3 font-semibold text-slate-500">{key}</th>
                  <td className="px-4 py-3 text-slate-700">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {activeTab === "评价" ? (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.author} className="rounded-[24px] bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">{review.author}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{review.content}</p>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
};

export default ProductTabs;
