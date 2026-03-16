/** 本文件实现商城首页，提供轮播、分类入口和推荐商品网格。 */

import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import HeroCarousel from "../components/home/HeroCarousel";
import SectionHeader from "../components/ui/SectionHeader";
import ProductCard from "../components/ui/ProductCard";
import PageSkeleton from "../components/ui/PageSkeleton";
import {
  WOMEN_DAY_CAMPAIGN,
  banners,
  categories,
  featuredProducts,
  products,
  womenDayProducts,
} from "../data/storefront";
import { usePageSkeleton } from "../hooks/usePageSkeleton";

const HomePage = () => {
  const loading = usePageSkeleton();
  const editorChoices = [...products].sort((left, right) => right.sales - left.sales).slice(0, 4);

  if (loading) {
    return <PageSkeleton variant="home" />;
  }

  return (
    <div className="space-y-14">
      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <HeroCarousel items={banners} />

        <div className="grid gap-6">
          <article className="rounded-[34px] border border-white/70 bg-white/90 p-7 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
              <Sparkles className="h-4 w-4" />
              New Mood
            </div>
            <h2 className="mt-5 font-display text-3xl text-slate-950">把日常购物做得更轻一点，也更完整一点。</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              首页负责引导、列表页负责查找、详情页负责决策、购物车负责结算。所有数据都来自本地 Mock 数据，
              但体验已经完整串起来。
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
            >
              开始逛商品
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "已上架商品", value: "24+" },
              { label: "首页推荐", value: "12" },
              { label: "支持终端", value: "PC / Mobile" },
            ].map((item) => (
              <article
                key={item.label}
                className="rounded-[28px] border border-white/70 bg-white/80 px-5 py-6 text-center shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
              >
                <p className="text-sm font-medium text-slate-500">{item.label}</p>
                <p className="mt-3 font-display text-3xl text-slate-950">{item.value}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Link
          to={`/products?campaign=${WOMEN_DAY_CAMPAIGN}`}
          className="group relative overflow-hidden rounded-[34px] bg-gradient-to-br from-rose-500 via-pink-500 to-orange-300 p-8 text-white shadow-[0_24px_70px_rgba(244,114,182,0.28)]"
        >
          <div className="absolute right-[-3rem] top-[-4rem] h-40 w-40 rounded-full bg-white/15 blur-2xl transition duration-500 group-hover:scale-125" />
          <div className="absolute bottom-[-4rem] left-[-2rem] h-32 w-32 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]">
              Women's Day
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight">妇女节活动卡片</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-rose-50">
              进入女性商品专场，精选商品统一 8 折。活动页会突出显示折后价，并把优惠价格一路带到详情页和购物车。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
                女性精选 {womenDayProducts.length} 款
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-rose-600">限时 8 折</span>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              点击进入女性商品页面
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        <div className="grid gap-4 sm:grid-cols-2">
          {womenDayProducts.slice(0, 2).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              campaign={WOMEN_DAY_CAMPAIGN}
              href={`/product/${product.id}?campaign=${WOMEN_DAY_CAMPAIGN}`}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeader
          eyebrow="Category Focus"
          title="按氛围而不是按压力去逛"
          description="把常见的鞋履、外套、箱包、数码、家居和运动分类收拢成更轻松的浏览入口。"
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className={`group overflow-hidden rounded-[30px] bg-gradient-to-br ${category.theme} p-[1px] shadow-[0_18px_42px_rgba(15,23,42,0.08)]`}
            >
              <div className="h-full rounded-[29px] bg-white/92 p-6 backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Category</p>
                <h3 className="mt-3 font-display text-2xl text-slate-950">{category.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{category.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition group-hover:text-orange-600">
                  查看该分类
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeader
          eyebrow="Featured"
          title="首页推荐商品"
          description="至少 12 个推荐商品卡片，支持直接点击进入详情页。"
          action={
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:text-orange-600"
            >
              查看全部商品
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeader
          eyebrow="Best Seller"
          title="正在被反复加入购物车"
          description="用销量更高的商品承接用户下一步浏览，保持首页的逛感与转化意图。"
        />
        <div className="grid gap-5 lg:grid-cols-4">
          {editorChoices.map((product, index) => (
            <article
              key={product.id}
              className="rounded-[30px] border border-white/70 bg-white/90 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">TOP {index + 1}</span>
                <span className="text-xs font-semibold text-slate-400">{product.category}</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">{product.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{product.description}</p>
              <Link
                to={`/product/${product.id}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-600"
              >
                打开详情
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
