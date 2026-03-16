/** 本文件提供页面级骨架屏，用于首页、列表页、详情页和购物车页的统一加载反馈。 */

interface PageSkeletonProps {
  variant?: "home" | "list" | "detail" | "cart";
}

const blocks = Array.from({ length: 8 }, (_, index) => index);

const PageSkeleton = ({ variant = "home" }: PageSkeletonProps) => {
  if (variant === "detail") {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-pulse rounded-[32px] bg-white/70 p-4">
          <div className="h-[520px] rounded-[24px] bg-slate-200" />
          <div className="mt-4 grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-24 rounded-[18px] bg-slate-200" />
            ))}
          </div>
        </div>
        <div className="animate-pulse space-y-4 rounded-[32px] bg-white/70 p-8">
          <div className="h-4 w-28 rounded-full bg-slate-200" />
          <div className="h-10 w-3/4 rounded-full bg-slate-200" />
          <div className="h-6 w-1/2 rounded-full bg-slate-200" />
          <div className="h-24 rounded-[24px] bg-slate-200" />
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-12 rounded-2xl bg-slate-200" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "cart") {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-4">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="animate-pulse rounded-[28px] bg-white/75 p-5">
              <div className="flex gap-4">
                <div className="h-28 w-24 rounded-[20px] bg-slate-200" />
                <div className="flex-1 space-y-3">
                  <div className="h-4 w-2/3 rounded-full bg-slate-200" />
                  <div className="h-4 w-1/3 rounded-full bg-slate-200" />
                  <div className="h-10 w-40 rounded-full bg-slate-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="animate-pulse rounded-[32px] bg-white/75 p-6">
          <div className="h-6 w-32 rounded-full bg-slate-200" />
          <div className="mt-6 space-y-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-4 rounded-full bg-slate-200" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {variant === "home" ? (
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="h-[420px] animate-pulse rounded-[34px] bg-white/75" />
          <div className="grid gap-6">
            <div className="h-48 animate-pulse rounded-[32px] bg-white/75" />
            <div className="h-48 animate-pulse rounded-[32px] bg-white/75" />
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {blocks.map((block) => (
          <div key={block} className="animate-pulse rounded-[28px] bg-white/75 p-4">
            <div className="h-60 rounded-[22px] bg-slate-200" />
            <div className="mt-4 h-4 w-20 rounded-full bg-slate-200" />
            <div className="mt-3 h-5 w-3/4 rounded-full bg-slate-200" />
            <div className="mt-5 h-4 w-full rounded-full bg-slate-200" />
            <div className="mt-2 h-4 w-2/3 rounded-full bg-slate-200" />
            <div className="mt-5 h-6 w-1/3 rounded-full bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageSkeleton;
