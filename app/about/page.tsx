import { identity, timeline, impactStats, organizations } from "@/lib/data";
import SectionReveal from "@/components/ui/SectionReveal";
import GoldButton from "@/components/ui/GoldButton";
import { ArrowRight, MapPin, Mail } from "lucide-react";

const LinkedinIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me",
  description: "My journey from banking VP to mindfulness leader, author, and philanthropist dedicated to balance, clarity, and joy.",
};

export default function AboutPage() {
  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="py-28 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #1A1600 0%, #143015 50%, #0A1200 100%)" }}
      >
        <div
          className="absolute top-0 left-1/3 w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{ background: "#8B7500" }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs text-[#CBAA20] tracking-widest uppercase font-body mb-4 animate-fade-in">
            My Story
          </p>
          <h1 className="font-heading text-5xl md:text-7xl font-semibold text-white mb-6 animate-fade-up">
            Neeva M. <span className="gold-shimmer">Pradhan</span>
          </h1>
          <p className="font-cormorant text-2xl italic text-[#C8BFAA] mb-6 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            {identity.headline}
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-[#8A8060] font-body animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              {identity.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={13} />
              {identity.email}
            </span>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <SectionReveal>
              <div className="sticky top-28">
                <div
                  className="rounded-2xl aspect-[3/4] flex items-center justify-center relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #2C5F2D 0%, #143015 60%, #1A1600 100%)" }}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: "radial-gradient(circle at 30% 70%, #8B7500 0%, transparent 60%)",
                    }}
                  />
                  <div className="text-center relative z-10">
                    <div
                      className="w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center border-2 border-[#8B7500]/40"
                      style={{ background: "rgba(139,117,0,0.1)" }}
                    >
                      <span className="font-heading text-5xl text-[#CBAA20]/60">NP</span>
                    </div>
                    <p className="font-cormorant text-xl italic text-[#CBAA20]">
                      &ldquo;{identity.tagline}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Quick links */}
                <div className="mt-6 flex flex-col gap-2">
                  <a
                    href={identity.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[#E8D5B7] hover:border-[#8B7500] transition-colors text-sm font-body text-[#3A3520]"
                  >
                    <LinkedinIcon size={16} className="text-[#8B7500]" />
                    Connect on LinkedIn
                  </a>
                  <GoldButton href="/contact" variant="outline" className="w-full justify-center">
                    Get in Touch <ArrowRight size={14} />
                  </GoldButton>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={150}>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#8B7500]" />
                <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">About</span>
              </div>
              <h2 className="font-heading text-3xl font-semibold text-[#1C1A14] mb-6">
                A Mind for Brands,{" "}
                <em className="font-normal text-[#8B7500]">a Heart for Stories</em>
              </h2>

              <div className="space-y-4 text-[#5A5238] font-body leading-relaxed">
                <p>
                  Before teaching mindfulness, I spent more than fifteen years in banking as a Vice
                  President at a U.S. Federal Credit Union. I was successful by every measurable
                  standard — and quietly searching for something more.
                </p>
                <p>
                  My encounter with Art of Living practices changed everything. Not in a dramatic,
                  lightning-bolt way, but gradually — a return to something I&apos;d always known but
                  forgotten in the noise of ambition. I learned that the most sophisticated leadership
                  skill is the ability to be fully present. That emotional intelligence isn&apos;t soft
                  — it&apos;s the hard edge of lasting effectiveness.
                </p>
                <p>
                  Today I serve as National Director and International Trainer for Art of Living
                  Corporate Programs Nepal, having trained 100+ organizations and touched over 10,000
                  professionals. I&apos;m a founding member of the Daya Foundation, dedicated to
                  preserving Nepal&apos;s cultural heritage. And I&apos;m a Past President of the Rotary
                  Club of Kathmandu Mid-Town — one of the most purpose-driven communities I know.
                </p>
                <p>
                  I also write. My memoir, <em>The Best of Both Worlds</em>, published by Mascot
                  Books in 2015, explores the immigrant experience — the negotiation between heritage
                  and adaptation, between who we came from and who we are becoming.
                </p>
                <p>
                  My philosophy, distilled: <strong>intention meets attention</strong>. When we
                  bring genuine care to what we do and who we serve, everything becomes meaningful.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                {impactStats.slice(0, 3).map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-[#F9F7F2] border border-[#E8D5B7]"
                  >
                    <div className="font-heading text-2xl font-bold text-[#8B7500]">{stat.value}</div>
                    <div className="text-xs text-[#5A5238] font-body mt-1 leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section
        className="py-24"
        style={{ background: "linear-gradient(180deg, #F9F7F2 0%, #F0EAD8 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <SectionReveal className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#8B7500]" />
              <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">Journey</span>
              <div className="h-px w-8 bg-[#8B7500]" />
            </div>
            <h2 className="font-heading text-4xl font-semibold text-[#1C1A14]">The Path So Far</h2>
          </SectionReveal>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#8B7500] via-[#E8D5B7] to-transparent" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <SectionReveal key={item.year} delay={i * 80}>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-16 flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-sm z-10 border-2 border-white shadow-card"
                        style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
                      >
                        {item.icon}
                      </div>
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="text-xs text-[#8B7500] font-body font-medium tracking-wide mb-1">
                        {item.year}
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-[#1C1A14] mb-1">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-[#5A5238] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A1600 0%, #2C1A00 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: "#8B7500" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <SectionReveal>
            <div className="text-[#CBAA20] text-3xl mb-6">✦</div>
            <h2 className="font-heading text-4xl md:text-5xl font-semibold text-white mb-8">
              Core Philosophy
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Intention", desc: "Every action rooted in purpose. Clarity before complexity." },
                { title: "Attention", desc: "Full presence as the highest form of respect — to people, work, and self." },
                { title: "Connection", desc: "Across cultures, generations, and disciplines. No silo survives meaning." },
              ].map((v, i) => (
                <div key={v.title} className="text-center">
                  <div className="font-heading text-2xl font-semibold text-[#CBAA20] mb-2">{v.title}</div>
                  <p className="font-body text-sm text-[#C8BFAA] leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <GoldButton href="/contact" size="lg">
                Work With Me <ArrowRight size={16} />
              </GoldButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
