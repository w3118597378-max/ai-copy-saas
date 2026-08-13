"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "../cn";
import { Badge } from "../Badge";
import { useAuth } from "../auth/AuthProvider";
import { Wand2, History, CreditCard, LogOut, ExternalLink, Shield } from "lucide-react";

const NAV_ITEMS = [
  { href: "/generate", label: "生成工作台", icon: Wand2 },
  { href: "/history", label: "历史记录", icon: History },
  { href: "/billing", label: "套餐管理", icon: CreditCard },
];

export function AppSidebar({ userName = "用户", userPlan = "free", usageLabel }: { userName?: string; userPlan?: string; usageLabel?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
  };
  return (
    <aside className="flex h-full w-64 flex-col border-r border-stone-800 bg-[#20201d] text-[#fffaf4]">
      <div className="flex h-16 items-center gap-2 border-b border-stone-700 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white text-sm font-bold">C</div>
        <span className="text-lg font-bold tracking-tight">CopyAI</span>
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
          <a href={`${process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3002"}/`}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-white transition-colors">
            <Shield className="h-5 w-5" /> <span>管理后台</span>
          </a>
        </div>
      </nav>
      <div className="border-t border-stone-700 p-4">
        {usageLabel && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs text-stone-400 mb-1">
              <span>本月用量</span><span>{usageLabel}</span>
            </div>
            <div className="h-1.5 rounded-full bg-stone-700 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-primary-400" />
            </div>
          </div>
        )}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-primary-800 text-sm font-semibold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{userName}</p>
            <Badge variant={userPlan === "free" ? "default" : "info"}>
              {userPlan === "free" ? "免费版" : userPlan === "pro" ? "Pro" : "Team"}
            </Badge>
          </div>
        </div>
        <button onClick={handleLogout}
          className="mt-3 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-stone-400 hover:bg-primary-950 hover:text-primary-200 transition-colors">
          <LogOut className="h-4 w-4" />
          <span>退出登录</span>
        </button>
      </div>
    </aside>
  );
}
