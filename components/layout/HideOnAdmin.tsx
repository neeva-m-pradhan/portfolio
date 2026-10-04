"use client";
import { usePathname } from "next/navigation";

// The admin area has its own header, so the public navbar/footer are skipped there.
export default function HideOnAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}
