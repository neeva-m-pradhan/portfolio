import Link from "next/link";
import GoldButton from "@/components/ui/GoldButton";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center grain-overlay"
      style={{ background: "linear-gradient(160deg, #1A1600 0%, #143015 60%, #0A1200 100%)" }}
    >
      <div className="text-center px-6">
        <div className="font-heading text-9xl font-bold text-[#8B7500]/20 mb-2 select-none">404</div>
        <h1 className="font-heading text-3xl font-semibold text-white mb-3">Page Not Found</h1>
        <p className="font-body text-[#C8BFAA] mb-8 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <GoldButton href="/" size="lg">
          <Home size={16} /> Back to Home
        </GoldButton>
      </div>
    </div>
  );
}
