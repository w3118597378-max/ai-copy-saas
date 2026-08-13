"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../cn";
import { LayoutDashboard, Users, FileText, Receipt, Shield, ExternalLink, Wand2 } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "总览", icon: LayoutDashboard },
  { href: "/users", label: "用户管理", icon: Users },
  { href: "/generations", label: "生成记录", icon: FileText },
  { href: "/billing", label: "支付订阅", icon: Receipt },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="flex h-full w-64 flex-col border-r border-stone-800 bg-[#20201d] text-white">
      <div className="flex h-16 items-center gap-2 border-b border-stone-700 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white text-sm font-bold">C</div>
        <div><span className="text-lg font-bold tracking-tight">CopyAI</span><span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-stone-400">Admin</span></div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}
              className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive ? "bg-primary-600 text-white shadow-[0_7px_18px_rgba(201,59,37,.22)]" : "text-stone-400 hover:bg-stone-800 hover:text-white"
              )}>
              <Icon className="h-5 w-5" /> <span>{item.label}</span>
            </Link>
          );
        })}
        <div className="pt-4 mt-4 border-t border-stone-700">
          <a href={process.env.NEXT_PUBLIC_WWW_URL || "http://localhost:3000"}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-white transition-colors">
            <ExternalLink className="h-5 w-5" /> <span>返回官网</span>
          </a>
          <a href={`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001"}/generate`}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-white transition-colors">
            <Wand2 className="h-5 w-5" /> <span>用户工作台</span>
          </a>
        </div>
      </nav>
      <div className="border-t border-stone-700 p-4">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-primary-300" />
          <span className="text-sm text-stone-400">超级管理员</span>
        </div>
      </div>
    </aside>
  );
}
