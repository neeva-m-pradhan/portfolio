"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch (err: unknown) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-4">
        <div className="text-3xl mb-2">✦</div>
        <p className="font-heading text-lg text-[#8B7500]">{message}</p>
        <p className="text-sm text-[#8A7A5A] font-body mt-1">Look out for reflections in your inbox.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 px-4 py-2.5 rounded-full text-sm font-body bg-white border border-[#E8D5B7] text-[#1C1A14] placeholder-[#B0A080] focus:outline-none focus:border-[#8B7500] transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
        >
          <Send size={14} />
          {status === "loading" ? "..." : "Subscribe"}
        </button>
      </form>
      {status === "error" && (
        <p className="mt-2 text-xs text-red-400 font-body text-center">{message}</p>
      )}
    </div>
  );
}
