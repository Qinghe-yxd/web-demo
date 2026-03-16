/** 本文件封装通用分节标题，统一首页与列表页的标题层级和操作入口。 */

import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}

const SectionHeader = ({ eyebrow, title, description, action }: SectionHeaderProps) => (
  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 font-display text-3xl text-slate-950 sm:text-4xl">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{description}</p>
    </div>
    {action ? <div>{action}</div> : null}
  </div>
);

export default SectionHeader;
