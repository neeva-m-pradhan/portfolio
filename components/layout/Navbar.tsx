"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Writings", path: "/writings" },
  {
    label: "Organizations",
    path: "#",
    dropdown: [
      { label: "Daya Foundation", path: "/daya-foundation" },
      { label: "AOL Corporate Nepal", path: "/aol-corporate-nepal" },
      { label: "Rotary Mid-Town", path: "/rotary-midtown" },
    ],
  },
  { label: "Contact", path: "/contact", cta: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setOpen(false); setDropdownOpen(false); }, [pathname]);

  // Every public page opens on a dark hero, so links must be light until the bar gets its cream background.
  const onDark = !scrolled && !open && !pathname.startsWith("/admin");
  const linkColor = onDark ? "text-[#E8DFC8] hover:text-[var(--gold-light)]" : "text-[#3A3520] hover:text-[var(--gold)]";
  const activeColor = onDark ? "text-[var(--gold-light)]" : "text-[var(--gold)]";

  const isActive = (path: string) => path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E8D5B7]"
          : onDark
            ? "bg-[#143015] border-b border-[#8B7500]/20"
            : "bg-transparent"
      }`}
      style={{ height: "var(--nav-height)" }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span
            className="font-heading text-xl font-semibold tracking-wide transition-colors"
            style={{ color: onDark ? "var(--gold-light)" : "var(--gold)" }}
          >
            Neeva M. Pradhan
          </span>
          <span className={`text-xs tracking-widest uppercase font-body transition-colors ${onDark ? "text-[#C8BFAA]" : "text-[#8A7A5A]"}`}>
            Author · Philanthropist
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li key={link.label} className="relative">
                <button
                  className={`nav-link flex items-center gap-1 text-sm font-body transition-colors ${
                    dropdownOpen ? activeColor : linkColor
                  }`}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg border border-[#E8D5B7] py-2 min-w-52 animate-scale-in">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.path}
                        href={item.path}
                        className="block px-4 py-2.5 text-sm text-[#3A3520] hover:bg-[#F9F7F2] hover:text-[var(--gold)] transition-colors font-body"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ) : link.cta ? (
              <li key={link.label}>
                <Link
                  href={link.path}
                  className="px-5 py-2 rounded-full text-sm font-body font-medium text-white transition-all duration-300 hover:opacity-90 hover:shadow-gold"
                  style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
                >
                  {link.label}
                </Link>
              </li>
            ) : (
              <li key={link.label}>
                <Link
                  href={link.path}
                  className={`nav-link text-sm font-body transition-colors ${
                    isActive(link.path) ? `${activeColor} active` : linkColor
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 transition-colors ${linkColor}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#E8D5B7] shadow-lg animate-fade-in">
          <ul className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <li key={link.label}>
                  <p className="py-2 text-xs font-body uppercase tracking-widest text-[#8A7A5A] mt-2">
                    Organizations
                  </p>
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className="block py-2 pl-3 text-sm text-[#3A3520] hover:text-[var(--gold)] font-body transition-colors border-l-2 border-[#E8D5B7] hover:border-[var(--gold)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </li>
              ) : link.cta ? (
                <li key={link.label} className="mt-3">
                  <Link
                    href={link.path}
                    className="block text-center py-2.5 rounded-full text-sm font-body font-medium text-white"
                    style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ) : (
                <li key={link.label}>
                  <Link
                    href={link.path}
                    className={`block py-2.5 text-sm font-body transition-colors ${
                      isActive(link.path) ? "text-[var(--gold)] font-medium" : "text-[#3A3520]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
