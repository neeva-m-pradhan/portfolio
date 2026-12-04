import { portfolioProjects } from "@/lib/data";
import SectionReveal from "@/components/ui/SectionReveal";
import GoldButton from "@/components/ui/GoldButton";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore my work in corporate wellness, cultural preservation, community service, and creative storytelling.",
};

const categoryColors: Record<string, string> = {
  "Corporate Wellness": "#2C5F2D",
  "Cultural Preservation": "#8B7500",
  "Community Service": "#C8102E",
  "Creative Writing": "#5B4FCF",
  "Leadership Development": "#1A6B8A",
};

export default function PortfolioPage() {
  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="py-28 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #143015 0%, #1A1600 50%, #0A1200 100%)" }}
      >
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15" style={{ background: "#8B7500" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs text-[#CBAA20] tracking-widest uppercase font-body mb-4 animate-fade-in">Work & Impact</p>
          <h1 className="font-heading text-5xl md:text-7xl font-semibold text-white mb-6 animate-fade-up">
            Portfolio
          </h1>
          <p className="font-body text-[#C8BFAA] text-lg max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Decades of purposeful work across mindfulness, cultural heritage, community development, and creative storytelling.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioProjects.map((project, i) => {
            const accent = categoryColors[project.category] ?? "#8B7500";
            return (
              <SectionReveal key={project.id} delay={i * 80}>
                <Link href={project.link} className="group block h-full">
                  <article className="h-full bg-white rounded-2xl border border-[#E8D5B7] overflow-hidden card-hover flex flex-col">
                    {/* Top accent */}
                    <div className="h-1 w-full transition-all duration-500" style={{ background: `linear-gradient(to right, ${accent}, ${accent}88)` }} />

                    <ImagePlaceholder
                      width={640}
                      height={360}
                      src={project.image}
                      label="Project"
                      alt={project.title}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                      rounded="rounded-none"
                      className="border-b border-[#E8D5B7]"
                    />

                    <div className="p-7 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className="text-xs font-body font-medium px-3 py-1 rounded-full"
                          style={{ background: `${accent}15`, color: accent, border: `1px solid ${accent}30` }}
                        >
                          {project.category}
                        </span>
                        <ArrowRight
                          size={15}
                          className="text-[#C8BFAA] group-hover:text-[#8B7500] group-hover:translate-x-1 transition-all"
                        />
                      </div>

                      <h2 className="font-heading text-xl font-semibold text-[#1C1A14] mb-3 group-hover:text-[#8B7500] transition-colors leading-snug">
                        {project.title}
                      </h2>

                      <p className="font-body text-sm text-[#5A5238] leading-relaxed mb-5 flex-1">
                        {project.description}
                      </p>

                      <div className="bg-[#F9F7F2] rounded-xl px-4 py-3 border border-[#E8D5B7] mb-4">
                        <p className="text-xs text-[#8A7A5A] font-body leading-relaxed">
                          <span className="font-medium text-[#5A5238]">Impact: </span>
                          {project.impact}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-body text-[#8A7A5A] bg-[#F0EAD8] px-2.5 py-0.5 rounded-full border border-[#E8D5B7]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Link>
              </SectionReveal>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #143015 0%, #2C5F2D 100%)" }}
      >
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <div className="text-[#CBAA20] text-2xl mb-4">✦</div>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white mb-4">
            Have a Project in Mind?
          </h2>
          <p className="font-body text-[#C8BFAA] mb-8">
            Whether it&apos;s corporate wellness, a cultural initiative, or a creative collaboration — let&apos;s talk.
          </p>
          <GoldButton href="/contact" size="lg">
            Start the Conversation <ArrowRight size={16} />
          </GoldButton>
        </div>
      </section>
    </div>
  );
}
