import { dayaFoundationData, organizations } from "@/lib/data";
import SectionReveal from "@/components/ui/SectionReveal";
import GoldButton from "@/components/ui/GoldButton";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import OrgLogo from "@/components/ui/OrgLogo";
import { ExternalLink, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daya Foundation",
  description: "Supporting education, health, and cultural heritage in Nepal. Preserving art, empowering artisans, uplifting communities.",
};

const org = organizations.find((o) => o.key === "dayaFoundation")!;

export default function DayaFoundationPage() {
  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="py-28 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #2A2200 0%, #4A3400 50%, #1A1600 100%)" }}
      >
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full blur-3xl" style={{ background: "#8B7500" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <OrgLogo {...org.logo} name={org.name} variant="badge" displayHeight={64} className="mb-8 animate-fade-in" />
          <p className="text-xs text-[#CBAA20] tracking-widest uppercase font-body mb-4 animate-fade-in">Since {dayaFoundationData.founded}</p>
          <h1 className="font-heading text-5xl md:text-7xl font-semibold text-white mb-4 animate-fade-up">
            Daya <span className="gold-shimmer">Foundation</span>
          </h1>
          <p className="font-cormorant text-2xl italic text-[#CBAA20] mb-4 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            Enhancing Community Through Education, Health & Culture
          </p>
          <p className="font-body text-[#C8BFAA] mb-8 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            {dayaFoundationData.mission}
          </p>
          <GoldButton href={org.externalUrl} external size="lg">
            Visit Official Site <ExternalLink size={15} />
          </GoldButton>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <SectionReveal className="mb-12">
          <ImagePlaceholder
            width={1600}
            height={640}
            src="/images/daya-courtyard-memorial.webp"
            position="50% 55%"
            label="Heritage banner"
            alt="Daya Foundation heritage work"
            sizes="(max-width: 1280px) 100vw, 1232px"
          />
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <SectionReveal>
            <div className="h-full bg-white rounded-2xl p-8 border border-[#E8D5B7]">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4" style={{ background: "#8B750015", border: "1px solid #8B750030" }}>🌿</div>
              <h2 className="font-heading text-xl font-semibold text-[#1C1A14] mb-3">Our Mission</h2>
              <p className="font-body text-[#5A5238] leading-relaxed text-sm">{dayaFoundationData.mission}</p>
            </div>
          </SectionReveal>
          <SectionReveal delay={100}>
            <div className="h-full bg-white rounded-2xl p-8 border border-[#E8D5B7]">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4" style={{ background: "#8B750015", border: "1px solid #8B750030" }}>✨</div>
              <h2 className="font-heading text-xl font-semibold text-[#1C1A14] mb-3">Our Vision</h2>
              <p className="font-body text-[#5A5238] leading-relaxed text-sm">{dayaFoundationData.vision}</p>
            </div>
          </SectionReveal>
        </div>

        {/* Community moments */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {[
            { src: "/images/daya-garden-group.webp", alt: "Daya Foundation members gathered in a garden", position: "50% 50%" },
            { src: "/images/daya-foundation-group.webp", alt: "Daya Foundation group photo with Neeva and partners", position: "50% 40%" },
          ].map((img, i) => (
            <SectionReveal key={img.src} delay={i * 80}>
              <ImagePlaceholder width={3} height={2} src={img.src} alt={img.alt} position={img.position} sizes="(max-width: 640px) 100vw, 600px" />
            </SectionReveal>
          ))}
        </div>

        {/* Objectives */}
        <SectionReveal className="mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-[#8B7500]" />
            <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">What We Do</span>
          </div>
          <h2 className="font-heading text-3xl font-semibold text-[#1C1A14] mb-8">Core Objectives</h2>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {dayaFoundationData.objectives.map((obj, i) => (
            <SectionReveal key={obj.title} delay={i * 60}>
              <div className="h-full bg-[#F9F7F2] rounded-xl p-6 border border-[#E8D5B7]">
                <div className="w-2 h-2 rounded-full mb-4" style={{ background: "#8B7500" }} />
                <h3 className="font-heading text-base font-semibold text-[#1C1A14] mb-2">{obj.title}</h3>
                <p className="font-body text-xs text-[#5A5238] leading-relaxed">{obj.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Culture Focus */}
        <SectionReveal>
          <div
            className="rounded-2xl p-10 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #2A2200 0%, #4A3400 100%)" }}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl" style={{ background: "#CBAA20" }} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#CBAA20]" />
                <span className="text-xs text-[#CBAA20] tracking-widest uppercase font-body">Heritage Work</span>
              </div>
              <h2 className="font-heading text-3xl font-semibold text-white mb-6">Culture Sector Initiatives</h2>
              <p className="font-body text-[#C8BFAA] mb-8 max-w-2xl">
                Daya Foundation honors Nepal&apos;s artistic legacy by uplifting local artisans, supporting sculptors, painters, and traditional craftsmen. We create platforms to showcase work and sustain living cultural traditions.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {dayaFoundationData.cultureInitiatives.map((item) => (
                  <div key={item.name} className="bg-white/5 rounded-xl p-5 border border-white/10">
                    <h4 className="font-heading text-sm font-semibold text-[#CBAA20] mb-2">{item.name}</h4>
                    <p className="font-body text-xs text-[#C8BFAA] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Neeva's Role */}
      <section className="py-16 bg-white border-y border-[#E8D5B7]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionReveal>
            <div className="text-[#8B7500] text-2xl mb-4">✦</div>
            <p className="text-xs text-[#8B7500] tracking-widest uppercase font-body mb-4">Neeva&apos;s Role</p>
            <h2 className="font-heading text-3xl font-semibold text-[#1C1A14] mb-3">Founding Member · Executive Member · Past President</h2>
            <p className="font-body text-[#5A5238] max-w-2xl mx-auto">
              From strategic direction to artisan partnerships and heritage advocacy, Neeva has been integral to the Daya Foundation since its inception in 2009.
            </p>
            <div className="mt-8 flex gap-4 justify-center flex-wrap">
              <GoldButton href={org.externalUrl} external>
                Visit Daya Foundation <ExternalLink size={14} />
              </GoldButton>
              <GoldButton href="/contact" variant="outline">
                Explore Partnership <ArrowRight size={14} />
              </GoldButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
