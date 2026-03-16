/** 本文件提供应用级布局，统一导航、页脚、装饰背景和路由出口。 */

import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Navbar";

const AppLayout = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.search]);

  return (
    <div className="app-shell">
      <div className="pointer-events-none fixed left-[-12rem] top-[-10rem] h-80 w-80 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none fixed right-[-8rem] top-[18rem] h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="pointer-events-none fixed bottom-[-10rem] left-[20%] h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl" />

      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <footer className="border-t border-white/60 bg-white/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-display text-xl text-slate-950">Northstar</p>
            <p className="mt-2 max-w-xl leading-7">
              一个只依赖 Mock 数据的购物网站前端原型，用于验证核心购物流程、视觉层次和响应式体验。
            </p>
          </div>
          <div className="grid gap-1 text-sm">
            <p>技术栈: React 18 / Vite / TypeScript / Tailwind CSS</p>
            <p>路由: React Router v6</p>
            <p>状态: Context + localStorage</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
