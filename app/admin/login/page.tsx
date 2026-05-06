"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Login failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #1A1600 0%, #0A1200 100%)" }}
    >
      <div className="w-full max-w-sm p-8 rounded-2xl border border-[#8B7500]/30 bg-[#1C1A14]">
        <div className="text-center mb-8">
          <div
            className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-[#CBAA20] font-heading text-xl"
            style={{ background: "rgba(139,117,0,0.15)" }}
          >
            NP
          </div>
          <h1 className="font-heading text-xl text-white mb-1">Admin Panel</h1>
          <p className="text-xs text-[#8A8060] font-body">Neeva M. Pradhan</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-body text-[#8A7A5A] mb-1.5">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#2A2800] border border-[#8B7500]/20 text-white text-sm font-body focus:outline-none focus:border-[#8B7500] transition-colors placeholder-[#5A5238]"
              placeholder="your@email.com"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-xs font-body text-[#8A7A5A] mb-1.5">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#2A2800] border border-[#8B7500]/20 text-white text-sm font-body focus:outline-none focus:border-[#8B7500] transition-colors placeholder-[#5A5238]"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {error && <p className="text-xs text-red-400 font-body">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl text-sm font-body font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
