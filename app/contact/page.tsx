"use client";
import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";

const SocialIcons = {
  Linkedin: ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  Facebook: ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  Instagram: ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  ),
  Youtube: ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
    </svg>
  ),
};
import { identity } from "@/lib/data";
import SectionReveal from "@/components/ui/SectionReveal";

const availability = [
  { icon: "🎤", title: "Speaking & Keynotes", desc: "Available for literary events, conferences, and panel discussions globally." },
  { icon: "🧘", title: "Corporate Training", desc: "Custom mindfulness & leadership programs for organizations in Nepal and remote." },
  { icon: "🤝", title: "Collaborations", desc: "Open to NGO/INGO partnerships, cultural initiatives, and creative projects." },
  { icon: "🌱", title: "Mentoring", desc: "Limited slots for 1:1 mindfulness & leadership mentoring sessions." },
];

const faq = [
  { q: "Do you offer virtual corporate training?", a: "Yes — all Art of Living Corporate Programs are available in flexible online, in-person, or hybrid formats." },
  { q: "How can I support Daya Foundation's work?", a: "We welcome partnerships, donations, and volunteer collaboration. Visit the Daya Foundation page to explore how." },
  { q: "Are you available for international speaking?", a: "Yes, I speak globally on mindfulness, cultural identity, and ethical leadership. Let's discuss your event." },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", organization: "", interest: "", message: "", consent: false });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Submission failed.");
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      console.error("Contact form error:", err);
    }
  };

  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="py-24 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #1A1600 0%, #143015 60%, #0A1200 100%)" }}
      >
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs text-[#CBAA20] tracking-widest uppercase font-body mb-4 animate-fade-in">Get in Touch</p>
          <h1 className="font-heading text-5xl md:text-7xl font-semibold text-white mb-4 animate-fade-up">
            Let&apos;s <span className="gold-shimmer">Connect</span>
          </h1>
          <p className="font-body text-[#C8BFAA] text-lg max-w-xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Whether you&apos;re curious about corporate training, want to collaborate, or simply want to say hello — I&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-10">
            <SectionReveal>
              <h2 className="font-heading text-2xl font-semibold text-[#1C1A14] mb-6">How I Can Help</h2>
              <div className="space-y-5">
                {availability.map((a) => (
                  <div key={a.title} className="flex gap-4 p-4 rounded-xl bg-white border border-[#E8D5B7]">
                    <span className="text-2xl flex-shrink-0">{a.icon}</span>
                    <div>
                      <p className="font-body font-medium text-[#1C1A14] text-sm mb-1">{a.title}</p>
                      <p className="font-body text-xs text-[#5A5238] leading-relaxed">{a.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal delay={100}>
              <div className="space-y-3">
                <a href={`mailto:${identity.email}`} className="flex items-center gap-3 text-sm font-body text-[#3A3520] hover:text-[#8B7500] transition-colors">
                  <Mail size={16} className="text-[#8B7500]" /> {identity.email}
                </a>
                <div className="flex items-center gap-3 text-sm font-body text-[#5A5238]">
                  <MapPin size={16} className="text-[#8B7500]" /> {identity.location}
                </div>
              </div>

              <div className="flex gap-3 mt-5">
                {[
                  { icon: SocialIcons.Linkedin, url: identity.social.linkedin, label: "LinkedIn" },
                  { icon: SocialIcons.Facebook, url: identity.social.facebook, label: "Facebook" },
                  { icon: SocialIcons.Instagram, url: identity.social.instagram, label: "Instagram" },
                  { icon: SocialIcons.Youtube, url: identity.social.youtube, label: "YouTube" },
                ].map(({ icon: Icon, url, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-[#E8D5B7] flex items-center justify-center text-[#8A7A5A] hover:border-[#8B7500] hover:text-[#8B7500] transition-all"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </SectionReveal>

            {/* FAQ */}
            <SectionReveal delay={150}>
              <h3 className="font-heading text-lg font-semibold text-[#1C1A14] mb-4">Quick Answers</h3>
              <div className="space-y-4">
                {faq.map((item) => (
                  <div key={item.q} className="border-l-2 border-[#8B7500]/30 pl-4">
                    <p className="font-body font-medium text-[#1C1A14] text-sm mb-1">{item.q}</p>
                    <p className="font-body text-xs text-[#5A5238] leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>

          {/* Right: Form */}
          <SectionReveal delay={100} className="lg:col-span-3">
            {status === "success" ? (
              <div role="status" className="h-full flex flex-col items-center justify-center text-center py-20 bg-white rounded-2xl border border-[#E8D5B7] p-8">
                <CheckCircle size={48} className="text-[#2C5F2D] mb-4" />
                <h3 className="font-heading text-2xl font-semibold text-[#1C1A14] mb-2">Message Sent!</h3>
                <p className="font-body text-[#5A5238] max-w-sm">
                  Thank you for reaching out. I&apos;ll get back to you within a few days.
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-[#E8D5B7] p-8 md:p-10">
                <h2 className="font-heading text-2xl font-semibold text-[#1C1A14] mb-2">Send a Message</h2>
                <p className="font-body text-sm text-[#8A7A5A] mb-8">I read every message personally.</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-body font-medium text-[#5A5238] mb-1.5">Full Name *</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E8D5B7] bg-[#F9F7F2] text-sm font-body text-[#1C1A14] focus:outline-none focus:border-[#8B7500] transition-colors placeholder-[#B0A080]"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-body font-medium text-[#5A5238] mb-1.5">Email Address *</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E8D5B7] bg-[#F9F7F2] text-sm font-body text-[#1C1A14] focus:outline-none focus:border-[#8B7500] transition-colors placeholder-[#B0A080]"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-xs font-body font-medium text-[#5A5238] mb-1.5">Organization (optional)</label>
                    <input
                      id="contact-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E8D5B7] bg-[#F9F7F2] text-sm font-body text-[#1C1A14] focus:outline-none focus:border-[#8B7500] transition-colors placeholder-[#B0A080]"
                      placeholder="Company or organization name"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="block text-xs font-body font-medium text-[#5A5238] mb-1.5">I&apos;m interested in... *</label>
                    <select
                      id="contact-interest"
                      required
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E8D5B7] bg-[#F9F7F2] text-sm font-body text-[#1C1A14] focus:outline-none focus:border-[#8B7500] transition-colors"
                    >
                      <option value="">Select a topic</option>
                      <option value="Corporate Training">Corporate Training</option>
                      <option value="Speaking Engagement">Speaking Engagement</option>
                      <option value="Book Collaboration">Book / Writing Collaboration</option>
                      <option value="Daya Foundation">Daya Foundation Partnership</option>
                      <option value="Rotary">Rotary Collaboration</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-body font-medium text-[#5A5238] mb-1.5">Message *</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E8D5B7] bg-[#F9F7F2] text-sm font-body text-[#1C1A14] focus:outline-none focus:border-[#8B7500] transition-colors resize-none placeholder-[#B0A080]"
                      placeholder="Tell me about your project, event, or question..."
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      required
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-0.5 accent-[#8B7500]"
                    />
                    <label htmlFor="consent" className="text-xs font-body text-[#5A5238] leading-relaxed">
                      I agree to be contacted regarding my inquiry. I understand my information will not be shared with third parties.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-body font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
                  >
                    <Send size={15} />
                    {status === "loading" ? "Sending..." : status === "error" ? "Try Again" : "Send Message"}
                  </button>
                  {status === "error" && (
                    <p role="alert" className="text-sm font-body text-red-700 text-center">
                      Something went wrong sending your message. Please try again, or email {identity.email} directly.
                    </p>
                  )}
                </form>
              </div>
            )}
          </SectionReveal>
        </div>
      </div>
    </div>
  );
}
