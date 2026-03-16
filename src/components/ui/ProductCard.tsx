/** 本文件封装商品卡片，供首页推荐、列表页和详情页推荐区域复用。 */

import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getCampaignPrice,
  getCampaignSavings,
  isWomenDayCampaign,
  isWomenDayProduct,
} from "../../data/storefront";
import type { Product } from "../../types/store";
import { formatCurrency } from "../../utils/currency";

interface ProductCardProps {
  product: Product;
  href?: string;
  campaign?: string | null;
}

const ProductCard = ({ product, href, campaign }: ProductCardProps) => {
  const hasCampaignPrice = isWomenDayCampaign(campaign) && isWomenDayProduct(product);
  const displayPrice = getCampaignPrice(product, campaign);
  const savings = getCampaignSavings(product, campaign);

  return (
    <Link
      to={href ?? `/product/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/70 bg-white/85 p-3 shadow-[0_18px_48px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_68px_rgba(249,115,22,0.18)]"
    >
      <div className="relative overflow-hidden rounded-[22px] bg-slate-100">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
          {product.tags[0]}
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-xs font-semibold text-white">
          <Star className="h-3.5 w-3.5 fill-current" />
          {product.rating.toFixed(1)}
        </div>
        {hasCampaignPrice ? (
          <div className="absolute bottom-3 left-3 rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            妇女节 8 折
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">{product.category}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-950">{product.name}</h3>
          </div>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-orange-500" />
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-500">{product.description}</p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className={`text-xl font-bold ${hasCampaignPrice ? "text-rose-600" : "text-slate-950"}`}>
              {formatCurrency(displayPrice)}
            </p>
            {hasCampaignPrice ? (
              <>
                <p className="mt-1 text-sm text-slate-400 line-through">{formatCurrency(product.price)}</p>
                <p className="mt-1 text-xs font-semibold text-rose-500">立省 {formatCurrency(savings)}</p>
              </>
            ) : (
              <p className="mt-1 text-sm text-slate-400 line-through">{formatCurrency(product.originalPrice)}</p>
            )}
          </div>
          <p
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              hasCampaignPrice ? "bg-rose-50 text-rose-600" : "bg-orange-50 text-orange-700"
            }`}
          >
            {hasCampaignPrice ? "女性专场" : `已售 ${product.sales}`}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
