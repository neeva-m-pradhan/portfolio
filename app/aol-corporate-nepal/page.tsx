import { aolProgramsData, organizations } from "@/lib/data";
import SectionReveal from "@/components/ui/SectionReveal";
import GoldButton from "@/components/ui/GoldButton";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import OrgLogo from "@/components/ui/OrgLogo";
import { ExternalLink, ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Art of Living Corporate Programs Nepal",
  description: "Evidence-based corporate wellness programs. Stress resilience, emotional intelligence, and leadership development for Nepali organizations.",
};

const org = organizations.find((o) => o.key === "aolCorporate")!;

const testimonials = [
  { quote: "I feel more positive and empowered, and my negative pessimistic attitude has decreased.", author: "Brijesh Pradhan", role: "Deputy Senior Officer" },
  { quote: "It helped me manage stress in my daily life and at work. The breathing techniques allow me to control my mind and relax.", author: "Ritu Shrestha", role: "Customer Relations" },
  { quote: "After this three-day program, I feel so relaxed. Thank you Neeva Ma'am and the entire team.", author: "Sushil Parajuli", role: "Operation Risk Manager" },
];

const impactStats = [
  { value: "100+", label: "Corporates Trained" },
  { value: "750+", label: "Corporate Groups" },
  { value: "96%", label: "Satisfaction Rate" },
  { value: "30+", label: "Countries Globally" },
];

export default function AolCorporatePage() {
  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="py-28 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #0A1E0B 0%, #143015 50%, #1C2C1D 100%)" }}
      >
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 right-1/3 w-96 h-96 rounded-full blur-3xl" style={{ background: "#2C5F2D" }} />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: "#8B7500" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <OrgLogo {...org.logo} name={org.name} variant="badge" displayHeight={64} className="mb-8 animate-fade-in" />
          <p className="text-xs text-[#CBAA20] tracking-widest uppercase font-body mb-4 animate-fade-in">Since 2020 · Nepal</p>
          <h1 className="font-heading text-4xl md:text-6xl font-semibold text-white mb-4 animate-fade-up">
            Art of Living<br />
            <span style={{ color: "#CBAA20" }}>Corporate Programs Nepal</span>
          </h1>
          <p className="font-cormorant text-2xl italic text-[#C8BFAA] mb-4 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            Inspiring Individuals · Transforming Organisations
          </p>
          <p className="font-body text-[#C8BFAA] mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.3s" }}>
            Evidence-based mindfulness and leadership programs rooted in the Well-Being Model. When
            transformation originates from self-mastery, it unleashes untapped capabilities.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <GoldButton href="https://corporate.artoflivingnepal.org.np/enquire/" external size="lg">
              Enquire Now <ExternalLink size={15} />
            </GoldButton>
            <GoldButton href={org.externalUrl} external variant="outline" size="lg">
              Official Site
            </GoldButton>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-14 bg-white border-b border-[#E8D5B7]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {impactStats.map((stat, i) => (
              <SectionReveal key={stat.label} delay={i * 80}>
                <div className="font-heading text-4xl font-bold mb-1" style={{ color: "#2C5F2D" }}>{stat.value}</div>
                <div className="font-body text-xs text-[#5A5238]">{stat.label}</div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <SectionReveal className="mb-16">
          <ImagePlaceholder
            width={1600}
            height={640}
            src="/images/aol-corporate-group.webp"
            position="50% 75%"
            label="Program banner"
            alt="Art of Living corporate program session"
            sizes="(max-width: 1280px) 100vw, 1232px"
          />
        </SectionReveal>

        <SectionReveal className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#2C5F2D]" />
            <span className="text-xs text-[#2C5F2D] tracking-widest uppercase font-body">What You Gain</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#1C1A14]">
            Program Benefits
          </h2>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {aolProgramsData.benefits.map((benefit, i) => (
            <SectionReveal key={benefit} delay={i * 50}>
              <div className="flex items-start gap-3 p-5 bg-white rounded-xl border border-[#E8D5B7]">
                <CheckCircle size={16} className="text-[#2C5F2D] flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-[#3A3520]">{benefit}</span>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Programs */}
        <SectionReveal className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#2C5F2D]" />
            <span className="text-xs text-[#2C5F2D] tracking-widest uppercase font-body">Offerings</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#1C1A14]">
            Program Catalog
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {aolProgramsData.programs.map((prog, i) => (
            <SectionReveal key={prog.name} delay={i * 70}>
              <div className="h-full bg-white rounded-2xl border border-[#E8D5B7] p-7 card-hover">
                <div
                  className="inline-block text-xs font-body font-medium px-3 py-1 rounded-full mb-4"
                  style={{ background: "#2C5F2D15", color: "#2C5F2D", border: "1px solid #2C5F2D30" }}
                >
                  {prog.duration}
                </div>
                <h3 className="font-heading text-lg font-semibold text-[#1C1A14] mb-2 leading-snug">{prog.name}</h3>
                <p className="font-body text-xs text-[#8A7A5A] mb-3">{prog.format}</p>
                <p className="font-body text-sm text-[#5A5238] leading-relaxed">{prog.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* Program moments */}
        <SectionReveal className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#2C5F2D]" />
            <span className="text-xs text-[#2C5F2D] tracking-widest uppercase font-body">In the Room</span>
          </div>
          <h2 className="font-heading text-3xl font-semibold text-[#1C1A14]">Program Moments</h2>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-20">
          {[
            { src: "/images/aol-corporate-discussion.webp", alt: "Corporate participants in a group discussion" },
            { src: "/images/aol-corporate-presenting.webp", alt: "Neeva guiding a corporate team session" },
            { src: "/images/neeva-speaking-podium.webp", alt: "Neeva speaking at a corporate event" },
            { src: "/images/aol-happiness-program-1.webp", alt: "Happiness Program group session with students" },
            { src: "/images/aol-happiness-program-2.webp", alt: "Happiness Program group photo" },
            { src: "/images/neeva-speaking-xavier.webp", alt: "Neeva speaking at Xavier Academy" },
          ].map((img, i) => (
            <SectionReveal key={img.src} delay={i * 60}>
              <ImagePlaceholder width={4} height={3} src={img.src} alt={img.alt} sizes="(max-width: 768px) 50vw, 400px" />
            </SectionReveal>
          ))}
        </div>

        {/* Testimonials */}
        <SectionReveal className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#2C5F2D]" />
            <span className="text-xs text-[#2C5F2D] tracking-widest uppercase font-body">Voices</span>
          </div>
          <h2 className="font-heading text-3xl font-semibold text-[#1C1A14]">What Participants Say</h2>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <SectionReveal key={t.author} delay={i * 80}>
              <div className="h-full bg-[#F9F7F2] rounded-2xl p-7 border border-[#E8D5B7] relative">
                <div className="absolute top-5 right-6 text-5xl text-[#E8D5B7] font-heading select-none leading-none">{'“'}</div>
                <p className="font-body text-sm text-[#3A3520] leading-relaxed mb-5 italic">{'“'}{t.quote}{'”'}</p>
                <div className="border-t border-[#E8D5B7] pt-4">
                  <p className="font-body font-medium text-sm text-[#1C1A14]">{t.author}</p>
                  <p className="font-body text-xs text-[#8A7A5A]">{t.role}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Neeva's Role CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A1E0B 0%, #143015 100%)" }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <SectionReveal>
            <div className="text-[#CBAA20] text-2xl mb-4">✦</div>
            <h2 className="font-heading text-3xl font-semibold text-white mb-3">
              Neeva&apos;s Role
            </h2>
            <p className="font-body text-[#C8BFAA] mb-2 font-medium">
              National Director · International Corporate Trainer · Senior Faculty · Advance Meditation Program Trainer
            </p>
            <p className="font-body text-[#8A9A8A] text-sm mb-8">
              Since July 2020, Neeva has designed and led programs impacting 750+ corporate groups across Nepal and the USA — bringing the Well-Being Model to diverse sectors with measurable outcomes.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <GoldButton href="https://corporate.artoflivingnepal.org.np/enquire/" external size="lg">
                Enquire About Programs <ArrowRight size={15} />
              </GoldButton>
              <GoldButton href="/contact" variant="outline" size="lg">
                Contact Neeva
              </GoldButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
