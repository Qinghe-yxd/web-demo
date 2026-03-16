/** 本文件实现商品列表页，负责搜索、筛选、排序与分页浏览。 */

import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState";
import PageSkeleton from "../components/ui/PageSkeleton";
import ProductCard from "../components/ui/ProductCard";
import SectionHeader from "../components/ui/SectionHeader";
import {
  WOMEN_DAY_CAMPAIGN,
  categories,
  isWomenDayCampaign,
  isWomenDayProduct,
  products,
  womenDayProducts,
} from "../data/storefront";
import { usePageSkeleton } from "../hooks/usePageSkeleton";

const pageSize = 8;

const sortOptions = [
  { label: "销量优先", value: "sales" },
  { label: "价格从低到高", value: "price-asc" },
  { label: "价格从高到低", value: "price-desc" },
];

const priceOptions = [
  { label: "全部价格", value: "all" },
  { label: "300 元以下", value: "0-300" },
  { label: "300 - 600 元", value: "300-600" },
  { label: "600 元以上", value: "600+" },
];

const ProductsPage = () => {
  const loading = usePageSkeleton();
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);

  const keyword = searchParams.get("keyword") ?? "";
  const activeCategory = searchParams.get("category") ?? "全部";
  const priceRange = searchParams.get("price") ?? "all";
  const sortBy = searchParams.get("sort") ?? "sales";
  const campaign = searchParams.get("campaign");
  const deferredKeyword = useDeferredValue(keyword);
  const isWomenDayView = isWomenDayCampaign(campaign);

  useEffect(() => {
    startTransition(() => setCurrentPage(1));
  }, [keyword, activeCategory, priceRange, sortBy]);

  const updateParam = (key: string, value: string, fallback?: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (!value || (fallback && value === fallback)) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }

    setSearchParams(nextParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const normalizedKeyword = deferredKeyword.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesCampaign = !isWomenDayView || isWomenDayProduct(product);
      const matchesKeyword =
        !normalizedKeyword ||
        [product.name, product.category, product.description, ...product.tags]
          .join(" ")
          .toLowerCase()
          .includes(normalizedKeyword);

      const matchesCategory = activeCategory === "全部" || product.category === activeCategory;
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "0-300" && product.price < 300) ||
        (priceRange === "300-600" && product.price >= 300 && product.price <= 600) ||
        (priceRange === "600+" && product.price > 600);

      return matchesCampaign && matchesKeyword && matchesCategory && matchesPrice;
    });

    return result.sort((left, right) => {
      if (sortBy === "price-asc") {
        return left.price - right.price;
      }

      if (sortBy === "price-desc") {
        return right.price - left.price;
      }

      return right.sales - left.sales;
    });
  }, [activeCategory, deferredKeyword, isWomenDayView, priceRange, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const pagedProducts = filteredProducts.slice((safeCurrentPage - 1) * pageSize, safeCurrentPage * pageSize);

  if (loading) {
    return <PageSkeleton variant="list" />;
  }

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow={isWomenDayView ? "Women's Day" : "Search & Filter"}
        title={isWomenDayView ? "女性商品专场" : "商品列表页"}
        description={
          isWomenDayView
            ? "当前仅展示女性精选商品，列表与详情页会突出展示妇女节 8 折价格。"
            : "支持实时搜索、分类筛选、价格区间与排序切换，并通过分页一次展示不少于 20 个商品。"
        }
      />

      {isWomenDayView ? (
        <section className="rounded-[34px] border border-rose-200 bg-gradient-to-r from-rose-50 to-orange-50 p-6 shadow-[0_18px_40px_rgba(244,114,182,0.12)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="inline-flex rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                妇女节限时活动
              </p>
              <h2 className="mt-4 font-display text-3xl text-slate-950">女性精选全场 8 折</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                已筛选出 {womenDayProducts.length} 款女性精选商品，折后价会以高亮色显示，进入详情页与购物车后继续生效。
              </p>
            </div>
            <button
              type="button"
              onClick={() => updateParam("campaign", "", WOMEN_DAY_CAMPAIGN)}
              className="inline-flex self-start rounded-full bg-white px-4 py-3 text-sm font-semibold text-rose-600 shadow-sm transition hover:bg-rose-500 hover:text-white"
            >
              退出活动页
            </button>
          </div>
        </section>
      ) : null}

      <section className="rounded-[34px] border border-white/70 bg-white/90 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="flex flex-col gap-6">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={keyword}
                onChange={(event) => updateParam("keyword", event.target.value)}
                placeholder="输入商品名、分类、标签，实时过滤"
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-orange-300 focus:bg-white focus:ring-4 focus:ring-orange-100"
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                <select
                  value={priceRange}
                  onChange={(event) => updateParam("price", event.target.value, "all")}
                  className="w-full bg-transparent outline-none"
                >
                  {priceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <ArrowRight className="h-4 w-4 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(event) => updateParam("sort", event.target.value, "sales")}
                  className="w-full bg-transparent outline-none"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {["全部", ...categories.map((category) => category.name)].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => updateParam("category", category, "全部")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 rounded-[28px] bg-white/65 px-5 py-4 text-sm text-slate-600 shadow-[0_10px_24px_rgba(15,23,42,0.05)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            当前共找到 <span className="font-bold text-slate-950">{filteredProducts.length}</span> 件商品
          </p>
          <p>
            第 <span className="font-bold text-slate-950">{safeCurrentPage}</span> / {totalPages} 页
          </p>
        </div>

        {pagedProducts.length ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {pagedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  campaign={campaign}
                  href={`/product/${product.id}${isWomenDayView ? `?campaign=${WOMEN_DAY_CAMPAIGN}` : ""}`}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-11 min-w-11 rounded-full px-4 text-sm font-semibold transition ${
                    safeCurrentPage === page
                      ? "bg-slate-950 text-white"
                      : "bg-white/85 text-slate-600 hover:bg-white hover:text-slate-950"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            title="没有找到匹配的商品"
            description="可以尝试更换关键词、切换分类或放宽价格区间。当前筛选逻辑完全由前端实时处理。"
            actionLabel="回到首页"
            actionHref="/"
          />
        )}
      </section>
    </div>
  );
};

export default ProductsPage;
