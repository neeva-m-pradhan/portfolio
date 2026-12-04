import Link from "next/link";
import { Heart } from "lucide-react";
import { identity } from "@/lib/data";

const SocialSVGs: Record<string, React.FC<{ size: number }>> = {
  linkedin: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  facebook: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  instagram: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  ),
  youtube: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
    </svg>
  ),
};

const footerLinks = {
  explore: [
    { label: "About Me", path: "/about" },
    { label: "Portfolio", path: "/portfolio" },
    { label: "Writings", path: "/writings" },
    { label: "Contact", path: "/contact" },
  ],
  organizations: [
    { label: "Daya Foundation", path: "/daya-foundation" },
    { label: "AOL Corporate Nepal", path: "/aol-corporate-nepal" },
    { label: "Rotary Mid-Town", path: "/rotary-midtown" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative pt-16 pb-8"
      style={{ background: "linear-gradient(175deg, #1C1A14 0%, #143015 60%, #0A1200 100%)" }}
    >
      {/* Decorative top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, #8B7500, #CBAA20, #8B7500, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3
              className="font-heading text-2xl font-semibold mb-2"
              style={{ color: "#CBAA20" }}
            >
              Neeva M. Pradhan
            </h3>
            <p className="text-xs tracking-widest uppercase text-[#8A8060] mb-4 font-body">
              Author · Philanthropist · Mindfulness Leader
            </p>
            <p className="text-[#C8BFAA] text-sm font-body leading-relaxed max-w-sm mb-6">
              Bridging cultures, preserving heritage, and cultivating inner excellence — one
              workshop, one story, and one community at a time.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {Object.entries(identity.social).map(([key, url]) => {
                const Icon = SocialSVGs[key as keyof typeof SocialSVGs];
                if (!Icon) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="w-9 h-9 rounded-full border border-[#3A3520] flex items-center justify-center text-[#8A8060] hover:border-[#8B7500] hover:text-[#CBAA20] transition-all duration-300"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-[#8B7500] font-body font-medium mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.explore.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-sm text-[#C8BFAA] hover:text-[#CBAA20] transition-colors font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Organizations + Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-[#8B7500] font-body font-medium mb-4">
              Organizations
            </h4>
            <ul className="space-y-2.5 mb-6">
              {footerLinks.organizations.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-sm text-[#C8BFAA] hover:text-[#CBAA20] transition-colors font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs tracking-widest uppercase text-[#8B7500] font-body font-medium mb-3">
              Contact
            </h4>
            <a
              href={`mailto:${identity.email}`}
              className="text-sm text-[#C8BFAA] hover:text-[#CBAA20] transition-colors font-body break-all"
            >
              {identity.email}
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="pt-6 border-t border-[#2A2510] flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-[#5A5238] font-body">
            © {year} Neeva M. Pradhan. All rights reserved.
          </p>
          <a
            href="https://sabalpoudel.com.np"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#5A5238] hover:text-[#CBAA20] transition-colors font-body flex items-center gap-1"
          >
            Made with <Heart size={11} className="text-[#8B7500]" fill="currentColor" /> in Kathmandu
          </a>
        </div>
      </div>
    </footer>
  );
}
