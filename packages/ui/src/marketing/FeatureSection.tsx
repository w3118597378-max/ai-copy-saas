import React from "react";
import type { Feature } from "@ai-copy/shared";
import * as Icons from "lucide-react";

export function FeatureSection({ features }: { features: Feature[] }) {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-stone-200 pb-10 lg:grid-cols-[.75fr_1.25fr]">
          <p className="font-mono text-xs uppercase tracking-[.17em] text-primary-700">一份 brief，多个落点</p>
          <div>
          <h2 className="max-w-2xl text-4xl font-bold tracking-[-.04em] text-stone-950 sm:text-5xl">让创作流程，而不是空白输入框，承接你的营销工作。</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-stone-600">从社交媒体到官网落地页，每份输出都带着同一份产品判断出发。</p>
          </div>
        </div>
        <div className="grid divide-y divide-stone-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {features.map((feature, index) => {
            const Icon = (Icons as any)[feature.icon.charAt(0).toUpperCase() + feature.icon.slice(1)] || Icons.Wand2;
            return (
              <div key={index} className="group px-0 py-9 lg:px-8 first:lg:pl-0 last:lg:pr-0">
                <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-[#fff1ed] text-primary-700 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-stone-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
