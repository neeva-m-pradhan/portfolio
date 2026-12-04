import { rotaryData, organizations } from "@/lib/data";
import SectionReveal from "@/components/ui/SectionReveal";
import GoldButton from "@/components/ui/GoldButton";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import OrgLogo from "@/components/ui/OrgLogo";
import { ExternalLink, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rotary Club of Kathmandu Mid-Town",
  description: "36+ years of compassionate action in education, health, and community development in Kathmandu.",
};

const org = organizations.find((o) => o.key === "rotaryMidtown")!;

export default function RotaryMidtownPage() {
  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="py-28 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #1A0005 0%, #3D0010 50%, #1A0005 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full blur-3xl" style={{ background: "#C8102E" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <OrgLogo {...org.logo} name={org.name} variant="badge" displayHeight={56} className="mb-8 animate-fade-in" />
          <p className="text-xs text-[#CBAA20] tracking-widest uppercase font-body mb-4 animate-fade-in">
            Chartered {rotaryData.chartered}
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-semibold text-white mb-4 animate-fade-up">
            Rotary Club of<br />
            <span style={{ color: "#E8A0B0" }}>Kathmandu Mid-Town</span>
          </h1>
          <p className="font-cormorant text-2xl italic text-[#C8BFAA] mb-4 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            Service Above Self · Turning Compassion into Action
          </p>
          <p className="font-body text-[#C8BFAA] mb-8 max-w-2xl mx-auto">
            {rotaryData.history}
          </p>
          <GoldButton href={org.externalUrl} external size="lg">
            Visit Club Site <ExternalLink size={15} />
          </GoldButton>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-white border-b border-[#E8D5B7]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: rotaryData.stats.years, label: "Years of Service" },
              { value: rotaryData.stats.members, label: "Active Members" },
              { value: rotaryData.stats.paulHarris, label: "Paul Harris Fellows" },
            ].map((stat, i) => (
              <SectionReveal key={stat.label} delay={i * 80}>
                <div className="font-heading text-3xl md:text-4xl font-bold mb-1" style={{ color: "#C8102E" }}>{stat.value}</div>
                <div className="font-body text-xs text-[#5A5238]">{stat.label}</div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6">
        <SectionReveal className="mb-16">
          <ImagePlaceholder
            width={1600}
            height={640}
            src="/images/rotary-midtown-cover.webp"
            position="50% 30%"
            label="Club banner"
            alt="Rotary Club of Kathmandu Mid-Town service project"
            sizes="(max-width: 1280px) 100vw, 1232px"
          />
        </SectionReveal>

        {/* About */}
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ background: "#C8102E" }} />
              <span className="text-xs tracking-widest uppercase font-body" style={{ color: "#C8102E" }}>Who We Are</span>
            </div>
            <h2 className="font-heading text-3xl font-semibold text-[#1C1A14] mb-5">Club Profile</h2>
            <div className="space-y-3 text-sm text-[#5A5238] font-body leading-relaxed">
              <p><strong className="text-[#1C1A14]">Location:</strong> {rotaryData.location}</p>
              <p><strong className="text-[#1C1A14]">Meetings:</strong> {rotaryData.meetingTime}</p>
              <p><strong className="text-[#1C1A14]">Club ID:</strong> {rotaryData.clubId}</p>
              <p className="mt-4">{rotaryData.history}</p>
            </div>
          </SectionReveal>

          <SectionReveal delay={120}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ background: "#C8102E" }} />
              <span className="text-xs tracking-widest uppercase font-body" style={{ color: "#C8102E" }}>Membership</span>
            </div>
            <h2 className="font-heading text-3xl font-semibold text-[#1C1A14] mb-5">Who We Are</h2>
            <div className="space-y-3">
              {[
                "Leading business & tourism sector professionals",
                "20% hold MDs or PhDs — one retired General",
                "5–10% international, diplomatic & expat community",
                "20–25% women members",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm font-body text-[#5A5238]">
                  <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#C8102E" }} />
                  {item}
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Service Focus */}
        <SectionReveal className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8" style={{ background: "#C8102E" }} />
            <span className="text-xs tracking-widest uppercase font-body" style={{ color: "#C8102E" }}>Impact Areas</span>
          </div>
          <h2 className="font-heading text-3xl font-semibold text-[#1C1A14]">Service Focus</h2>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {rotaryData.serviceFocus.map((focus, i) => (
            <SectionReveal key={focus} delay={i * 60}>
              <div className="flex items-center gap-3 p-5 bg-white rounded-xl border border-[#E8D5B7]">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#C8102E" }} />
                <span className="font-body text-sm text-[#3A3520] font-medium">{focus}</span>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Current Leadership */}
        <SectionReveal>
          <div className="bg-[#F9F7F2] rounded-2xl p-8 border border-[#E8D5B7]">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8" style={{ background: "#C8102E" }} />
              <span className="text-xs tracking-widest uppercase font-body" style={{ color: "#C8102E" }}>2025–2026</span>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-[#1C1A14] mb-6">Current Leadership</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { title: "RI President", name: rotaryData.currentLeadership.riPresident },
                { title: "District Governor", name: rotaryData.currentLeadership.districtGovernor },
                { title: "Club President", name: rotaryData.currentLeadership.clubPresident },
              ].map((leader) => (
                <div key={leader.title} className="text-center p-4 bg-white rounded-xl border border-[#E8D5B7]">
                  <p className="text-xs text-[#8A7A5A] font-body mb-1">{leader.title}</p>
                  <p className="font-heading text-base font-semibold text-[#1C1A14]">{leader.name}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Neeva's Role CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A0005 0%, #3D0010 100%)" }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <SectionReveal>
            <div className="text-[#CBAA20] text-2xl mb-4">✦</div>
            <h2 className="font-heading text-3xl font-semibold text-white mb-3">Neeva&apos;s Role</h2>
            <p className="font-body text-[#E8A0B0] font-medium mb-2">
              Past President (2019–2020) · Active Member · Assistant Governor (District 3292, 2021–2022)
            </p>
            <p className="font-body text-[#C8BFAA] text-sm mb-8 max-w-xl mx-auto">
              From leading service initiatives during a global pandemic to mentoring emerging leaders and representing the club at international Rotary forums — service above self in action.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <GoldButton href={org.externalUrl} external size="lg">
                Learn More <ExternalLink size={14} />
              </GoldButton>
              <GoldButton href="/contact" variant="outline" size="lg">
                Get Involved <ArrowRight size={14} />
              </GoldButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
