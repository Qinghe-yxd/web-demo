/** 本文件实现商品详情页，包含图集、规格选择、数量调整、Tabs 和推荐商品。 */

import { Heart, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import ProductGallery from "../components/product/ProductGallery";
import ProductTabs from "../components/product/ProductTabs";
import EmptyState from "../components/ui/EmptyState";
import PageSkeleton from "../components/ui/PageSkeleton";
import ProductCard from "../components/ui/ProductCard";
import QuantityStepper from "../components/ui/QuantityStepper";
import SectionHeader from "../components/ui/SectionHeader";
import {
  WOMEN_DAY_CAMPAIGN,
  getCampaignPrice,
  getCampaignSavings,
  getProductById,
  getRecommendedProducts,
  isWomenDayCampaign,
  isWomenDayProduct,
} from "../data/storefront";
import { useCart } from "../hooks/useCart";
import { usePageSkeleton } from "../hooks/usePageSkeleton";
import type { Product } from "../types/store";
import { formatCurrency } from "../utils/currency";

const ProductDetailContent = ({ product, campaign }: { product: Product; campaign?: string | null }) => {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const isWomenDayView = isWomenDayCampaign(campaign) && isWomenDayProduct(product);
  const displayPrice = getCampaignPrice(product, campaign);
  const campaignSavings = getCampaignSavings(product, campaign);

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const recommendedProducts = getRecommendedProducts(product.id, product.category, 4);

  const handleAddToCart = () => {
    addItem({
      product,
      quantity,
      color: selectedColor,
      size: selectedSize,
      campaign: isWomenDayView ? WOMEN_DAY_CAMPAIGN : undefined,
      unitPrice: isWomenDayView ? displayPrice : undefined,
    });
  };

  const handleBuyNow = () => {
    addItem({
      product,
      quantity,
      color: selectedColor,
      size: selectedSize,
      campaign: isWomenDayView ? WOMEN_DAY_CAMPAIGN : undefined,
      unitPrice: isWomenDayView ? displayPrice : undefined,
    });
    navigate("/cart");
  };

  return (
    <div className="space-y-10">
      <nav className="text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900">
          首页
        </Link>
        <span className="mx-2">/</span>
        <Link to={isWomenDayView ? `/products?campaign=${WOMEN_DAY_CAMPAIGN}` : "/products"} className="hover:text-slate-900">
          {isWomenDayView ? "女性商品专场" : "商品列表"}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">{product.name}</span>
      </nav>

      <section className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
        <ProductGallery
          images={product.images}
          name={product.name}
          activeImage={selectedImage}
          onSelect={setSelectedImage}
        />

        <div className="rounded-[34px] border border-white/70 bg-white/90 p-7 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">{product.category}</p>
          <h1 className="mt-3 font-display text-4xl text-slate-950">{product.name}</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-end gap-4">
            <div>
              <p className={`text-3xl font-bold ${isWomenDayView ? "text-rose-600" : "text-slate-950"}`}>
                {formatCurrency(displayPrice)}
              </p>
              {isWomenDayView ? (
                <>
                  <p className="mt-2 text-sm text-slate-400 line-through">{formatCurrency(product.price)}</p>
                  <p className="mt-2 text-sm font-semibold text-rose-500">妇女节专享立省 {formatCurrency(campaignSavings)}</p>
                </>
              ) : (
                <p className="mt-2 text-sm text-slate-400 line-through">{formatCurrency(product.originalPrice)}</p>
              )}
            </div>
            {isWomenDayView ? (
              <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-600">妇女节 8 折</span>
            ) : null}
            <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-700">
              库存 {product.stock}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">
              已售 {product.sales}
            </span>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm font-semibold text-slate-900">颜色</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      selectedColor === color
                        ? "bg-slate-950 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">尺码 / 规格</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      selectedSize === size
                        ? "bg-slate-950 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">数量</p>
              <div className="mt-3">
                <QuantityStepper
                  value={quantity}
                  onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
                  onIncrease={() => setQuantity((current) => current + 1)}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-orange-500"
            >
              <ShoppingBag className="h-4 w-4" />
              加入购物车
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-950 bg-white px-5 py-4 text-sm font-semibold text-slate-950 transition hover:border-orange-500 hover:text-orange-500"
            >
              <Heart className="h-4 w-4" />
              立即购买
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <article className="rounded-[24px] bg-slate-50 p-4">
              <Truck className="h-5 w-5 text-orange-500" />
              <p className="mt-3 text-sm font-semibold text-slate-900">快速发货</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">多数商品 24-48 小时内发出</p>
            </article>
            <article className="rounded-[24px] bg-slate-50 p-4">
              <ShieldCheck className="h-5 w-5 text-orange-500" />
              <p className="mt-3 text-sm font-semibold text-slate-900">无敏感信息</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">当前为纯前端原型，不采集支付信息</p>
            </article>
            <article className="rounded-[24px] bg-slate-50 p-4">
              <Heart className="h-5 w-5 text-orange-500" />
              <p className="mt-3 text-sm font-semibold text-slate-900">高颜值展示</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">图集、规格和参数展示完整可读</p>
            </article>
          </div>
        </div>
      </section>

      <ProductTabs product={product} />

      <section className="space-y-6">
        <SectionHeader
          eyebrow="You May Also Like"
          title="底部推荐商品"
          description="结合当前分类与高评分商品给出补充推荐，延续浏览链路。"
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {recommendedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              campaign={campaign}
              href={`/product/${item.id}${isWomenDayCampaign(campaign) ? `?campaign=${WOMEN_DAY_CAMPAIGN}` : ""}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

const ProductDetailPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const loading = usePageSkeleton();
  const campaign = searchParams.get("campaign");
  const product = useMemo(() => (id ? getProductById(id) : undefined), [id]);

  if (!product) {
    return (
      <EmptyState
        title="这件商品暂时不存在"
        description="可能是链接已失效，或者当前商品还没有被加入到 Mock 数据中。"
        actionLabel="返回商品列表"
        actionHref="/products"
      />
    );
  }

  if (loading) {
    return <PageSkeleton variant="detail" />;
  }

  return <ProductDetailContent key={`${product.id}-${campaign ?? "default"}`} product={product} campaign={campaign} />;
};

export default ProductDetailPage;
