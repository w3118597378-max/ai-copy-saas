"use client";
import React, { useState } from "react";
import { cn } from "../cn";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@ai-copy/shared";

export function FAQSection({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[.17em] text-primary-700">Clear answers</p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-.04em] text-stone-950 sm:text-5xl">先把关键问题说清楚。</h2>
          <p className="mt-4 text-lg text-stone-600">关于 CopyAI，你可能想了解的一切。</p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-stone-200 border-y border-stone-200">
          {items.map((item, index) => (
            <div key={index} className="py-5">
              <button onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between text-left">
                <span className="text-base font-medium text-stone-900">{item.question}</span>
                <ChevronDown className={cn("h-5 w-5 text-primary-600 transition-transform", openIndex === index && "rotate-180")} />
              </button>
              {openIndex === index && <p className="mt-3 pr-8 text-sm leading-7 text-stone-600">{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
