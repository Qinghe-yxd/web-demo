/** 本文件实现全局导航栏，负责搜索入口、分类跳转、购物车入口和用户头像区域。 */

import { Search, ShoppingBag, UserCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { WOMEN_DAY_CAMPAIGN, categories, isWomenDayCampaign } from "../../data/storefront";
import { useCart } from "../../hooks/useCart";

const Navbar = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("keyword") ?? "");
  const campaign = searchParams.get("campaign");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextParams = new URLSearchParams();
    if (isWomenDayCampaign(campaign)) {
      nextParams.set("campaign", WOMEN_DAY_CAMPAIGN);
    }
    if (keyword.trim()) {
      nextParams.set("keyword", keyword.trim());
    }

    navigate({
      pathname: "/products",
      search: nextParams.toString() ? `?${nextParams.toString()}` : "",
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-[rgba(255,250,245,0.82)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-wrap items-center gap-4 lg:flex-nowrap">
            <Link to="/" className="shrink-0">
              <span className="font-display text-2xl text-slate-950">Northstar</span>
              <span className="ml-2 rounded-full bg-orange-500 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white">
                C-Store
              </span>
            </Link>

            <form onSubmit={handleSubmit} className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="搜索商品、风格或关键词"
                className="w-full rounded-full border border-white/70 bg-white/90 py-3 pl-11 pr-4 text-sm text-slate-700 shadow-[0_10px_24px_rgba(15,23,42,0.06)] outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
              />
            </form>

            <nav className="flex items-center gap-2">
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-slate-950 text-white" : "bg-white/80 text-slate-600 hover:bg-white"
                  }`
                }
              >
                逛商品
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-slate-950 text-white" : "bg-white/80 text-slate-600 hover:bg-white"
                  }`
                }
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  购物车
                </span>
                {cartCount > 0 ? (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[11px] font-bold text-white">
                    {cartCount}
                  </span>
                ) : null}
              </NavLink>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white"
              >
                <UserCircle2 className="h-5 w-5" />
                YD
              </button>
            </nav>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            <Link to="/" className="whitespace-nowrap rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
              首页
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="whitespace-nowrap rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-slate-900"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
