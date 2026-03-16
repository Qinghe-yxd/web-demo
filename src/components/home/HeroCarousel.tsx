/** 本文件负责首页轮播区域，承载主促销内容和首页第一视觉。 */

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Banner } from "../../types/store";

interface HeroCarouselProps {
  items: Banner[];
}

const HeroCarousel = ({ items }: HeroCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [items.length]);

  const activeItem = items[activeIndex];

  return (
    <section className="relative overflow-hidden rounded-[36px] bg-slate-950 text-white shadow-[0_32px_80px_rgba(15,23,42,0.28)]">
      <img src={activeItem.image} alt={activeItem.title} className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-950/15" />

      <div className="relative flex min-h-[430px] flex-col justify-between p-8 sm:p-10">
        <div className="max-w-xl">
          <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-orange-200">
            Studio Picks
          </p>
          <h1 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">{activeItem.title}</h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-slate-200 sm:text-base">{activeItem.subtitle}</p>
          <Link
            to={activeItem.href}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-300"
          >
            立即进入会场
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition ${
                  index === activeIndex ? "w-10 bg-orange-300" : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`切换到第 ${index + 1} 张轮播图`}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
              className="rounded-full border border-white/20 bg-white/10 p-3 transition hover:bg-white/20"
              aria-label="上一张"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
              className="rounded-full border border-white/20 bg-white/10 p-3 transition hover:bg-white/20"
              aria-label="下一张"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
