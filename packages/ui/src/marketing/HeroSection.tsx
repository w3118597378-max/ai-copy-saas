import React from "react";
import Link from "next/link";
import { Button } from "../Button";
import { ArrowRight, Quote } from "lucide-react";

export function HeroSection({ appUrl = "http://localhost:3001" }: { appUrl?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-[#fdfaf5]">
      <div className="absolute -right-28 top-20 h-[30rem] w-[30rem] rounded-full bg-primary-100/70 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
          <p className="mb-7 font-mono text-xs font-medium uppercase tracking-[.2em] text-primary-700">Campaign copy, made usable</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[.98] tracking-[-.055em] text-stone-950 sm:text-6xl lg:text-7xl">
            从产品信息，<br />到<strong className="font-bold text-primary-600">可投放的文案。</strong>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-stone-600">
            让产品、受众、卖点与投放渠道同桌出现。CopyAI 将它们整理为可继续编辑、复制和复用的营销初稿。
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href={`${appUrl}/register`}>
              <Button size="lg" className="gap-2">免费开始使用 <ArrowRight className="h-4 w-4" /></Button>
            </Link>
            <Link href="#features"><Button variant="outline" size="lg">了解更多</Button></Link>
          </div>
          <p className="mt-5 text-sm text-stone-500">无需信用卡 · 每日 3 次免费生成</p>
          </div>
          <div className="relative border border-stone-300 bg-white p-1 shadow-[18px_22px_55px_rgba(55,35,25,.16)]">
          <div className="flex items-center justify-between border-b border-stone-200 bg-[#f8f3ec] px-5 py-3">
            <span className="font-mono text-[10px] uppercase tracking-[.18em] text-stone-500">CopyAI / campaign brief</span>
            <span className="rounded-full bg-primary-100 px-2.5 py-1 text-[10px] font-bold text-primary-800">准备生成</span>
          </div>
          <div className="grid grid-cols-2 gap-px bg-stone-200">
            <div className="space-y-4 bg-white p-6">
              <p className="font-mono text-[10px] uppercase tracking-[.16em] text-stone-400">输入上下文</p>
              {['产品：Launchnote','受众：独立开发者','渠道：产品发布页'].map((text) => <div key={text} className="border-b border-stone-200 pb-2 text-sm text-stone-700">{text}</div>)}
              <div className="inline-flex bg-primary-600 px-4 py-2 text-sm font-semibold text-white">生成 4 种文案</div>
            </div>
            <div className="bg-[#20201d] p-6 text-[#fffaf4]">
              <p className="font-mono text-[10px] uppercase tracking-[.16em] text-primary-300">Landing page · Headline</p>
              <Quote className="mt-7 h-5 w-5 text-primary-400" />
              <p className="mt-3 text-2xl font-semibold leading-snug tracking-tight">把每一次发布，变成下一位用户的开始。</p>
              <p className="mt-5 text-sm leading-6 text-stone-300">先写清你在为谁解决什么问题，再让每个渠道拥有自己的语言。</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
