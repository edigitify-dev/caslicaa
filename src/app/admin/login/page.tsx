"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, LockKeyhole } from "lucide-react";

import { FormField } from "@/components/admin/form-field";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-50 px-4">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/app1.jpeg"
          alt="Premium Light Background"
          fill
          priority
          className="object-cover"
        />
        {/* Light gradient overlay to ensure text legibility but keep image visible */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/30 to-white/60" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/40 bg-white/80 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
        
        {/* Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Admin Console
          </h1>
          <p className="mt-2 text-sm font-medium text-zinc-500">
            Sign in to manage Casilica content
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormField
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            labelClassName="text-zinc-700 font-bold"
            className="rounded-xl border-zinc-200 bg-white/70 px-4 py-3 text-zinc-900 shadow-sm placeholder:text-zinc-400 transition-colors focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary"
          />
          <FormField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            labelClassName="text-zinc-700 font-bold"
            className="rounded-xl border-zinc-200 bg-white/70 px-4 py-3 text-zinc-900 shadow-sm placeholder:text-zinc-400 transition-colors focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary"
          />

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-50 p-3 text-center text-sm font-bold text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group relative mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LockKeyhole className="h-4 w-4 opacity-90 transition-transform group-hover:scale-110" />
            )}
            {loading ? "Authenticating..." : "Sign in to Dashboard"}
          </button>
        </form>
        
        <div className="mt-8 text-center text-[11px] font-bold uppercase tracking-wider text-zinc-400">
          Secure access restricted to authorized personnel only.
        </div>
      </div>
    </div>
  );
}
