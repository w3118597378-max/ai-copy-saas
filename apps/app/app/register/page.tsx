"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Alert, Button, Input, Label, useAuth } from "@ai-copy/ui";

export default function RegisterPage() {
  const router = useRouter();
  const { signUp, signOut } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // 前端校验
    if (password.length < 6) {
      setError("密码至少需要 6 位字符");
      return;
    }

    setLoading(true);

    try {
      const { error: err, needsEmailConfirmation } = await signUp(email, password);

      if (err) {
        if (err.includes("already registered")) {
          setError("该邮箱已注册，请直接登录");
        } else {
          // 显示原始错误信息，方便排查
          setError(err);
        }
        setLoading(false);
      } else {
        // 注册成功，退出自动登录，让用户手动登录
        await signOut();
        router.push("/login?registered=1");
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "注册失败，请检查网络或联系支持");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] px-4 py-10 sm:flex sm:items-center sm:justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-lg font-bold text-white shadow-[0_8px_18px_rgba(201,59,37,.22)]">C</div>
            <span className="text-2xl font-bold tracking-tight text-stone-900">CopyAI</span>
          </Link>
          <div className="mt-2">
            <a href={process.env.NEXT_PUBLIC_WWW_URL || "http://localhost:3100"} className="text-sm text-stone-400 transition-colors hover:text-primary-700">
              ← 返回官网
            </a>
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-stone-900">创建账户</h1>
          <p className="mt-2 text-stone-500">免费开始，把每次营销创作放回正轨。</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-[0_20px_60px_rgba(63,44,28,.10)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* 邮箱 */}
            <div>
              <Label htmlFor="register-email">邮箱</Label>
              <Input
                id="register-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5"
                placeholder="you@example.com"
                required
              />
            </div>

            {/* 密码 */}
            <div>
              <Label htmlFor="register-password">密码</Label>
              <Input
                id="register-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5"
                placeholder="至少 6 位字符"
                required
                minLength={6}
              />
            </div>

            {/* 错误提示 */}
            {error && (
              <Alert variant="destructive">
                {error}
              </Alert>
            )}

            {/* 注册按钮 */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full"
            >
              {loading ? "注册中..." : "注册"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            已有账户？{" "}
            <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
              登录
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
