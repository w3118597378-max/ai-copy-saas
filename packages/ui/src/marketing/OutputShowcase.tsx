import React from "react";
import { Card } from "../Card";

export function OutputShowcase({ content }: { content: string }) {
  return (
    <section className="bg-[#20201d] py-24 text-[#fffaf4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-7 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <p className="font-mono text-xs uppercase tracking-[.17em] text-primary-300">Output / example</p>
          <div>
          <h2 className="text-4xl font-bold tracking-[-.04em] sm:text-5xl">文案不是填充物。<br />它是行动的第一步。</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-stone-300">输入简短的产品判断，获得可以直接带去各个渠道继续打磨的多版本输出。</p>
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-5xl border border-stone-700 bg-[#292825] p-1">
          <Card className="overflow-hidden rounded-none border-0 bg-[#fffaf4] shadow-none">
            <div className="flex items-center gap-3 border-b border-stone-200 bg-[#f4eee6] px-5 py-3">
              <span className="bg-primary-100 px-2.5 py-1 text-xs font-semibold text-primary-800">社交媒体</span>
              <span className="font-mono text-[10px] uppercase tracking-[.12em] text-stone-500">发售活动 / v1</span>
            </div>
            <div className="p-8 sm:p-11">
              <pre className="whitespace-pre-wrap text-lg leading-9 text-stone-800 font-sans">{content}</pre>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
