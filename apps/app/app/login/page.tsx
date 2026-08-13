"use client";
import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Alert, Button, Input, Label, useAuth } from "@ai-copy/ui";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(searchParams.get("registered") === "1" ? "注册成功！请使用你的邮箱和密码登录" : "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: err } = await signIn(email, password);

    if (err) {
      // 中文错误提示
      if (err.includes("Invalid login credentials")) {
        setError("邮箱或密码错误");
      } else if (err.includes("Email not confirmed")) {
        setError("邮箱未验证，请检查收件箱");
      } else {
        setError(err);
      }
      setLoading(false);
    } else {
      // 登录成功，跳转到工作台
      router.push("/generate");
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
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-stone-900">欢迎回来</h1>
          <p className="mt-2 text-stone-500">继续把产品判断变成可投放的文案。</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-[0_20px_60px_rgba(63,44,28,.10)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* 邮箱 */}
            <div>
              <Label htmlFor="login-email">邮箱</Label>
              <Input
                id="login-email"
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
              <Label htmlFor="login-password">密码</Label>
              <Input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5"
                placeholder="......"
                required
              />
            </div>

            {/* 成功提示 */}
            {success && (
              <Alert variant="success">
                {success}
              </Alert>
            )}

            {/* 错误提示 */}
            {error && (
              <Alert variant="destructive">
                {error}
              </Alert>
            )}

            {/* 登录按钮 */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full"
            >
              {loading ? "登录中..." : "登录"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            还没有账户？{" "}
            <Link href="/register" className="text-primary-600 hover:text-primary-700 font-medium">
              免费注册
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#fdfaf5]">
        <p className="text-stone-500">加载中...</p>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
