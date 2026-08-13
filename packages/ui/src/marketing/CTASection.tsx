import React from "react";
import Link from "next/link";
import { Button } from "../Button";
import { ArrowRight } from "lucide-react";

export function CTASection({ appUrl = "http://localhost:3001" }: { appUrl?: string }) {
  return (
    <section className="bg-primary-600 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[.17em] text-primary-100">Your next launch starts here</p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-.04em] text-white sm:text-5xl">让下一条文案，离行动更近一点。</h2>
          <p className="mt-4 text-lg text-primary-100">注册即享每日 3 次免费生成，无需信用卡</p>
          <div className="mt-10">
            <Link href={`${appUrl}/register`}>
              <Button size="lg" className="border-2 border-white bg-white text-primary-600 hover:bg-primary-50 gap-2">
                免费开始使用 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
