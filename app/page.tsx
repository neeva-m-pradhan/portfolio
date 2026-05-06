import Link from "next/link";
import { ArrowRight, BookOpen, Users, Globe, Star } from "lucide-react";
import { identity, impactStats, organizations, testimonials, featuredBook } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { PostStatus } from "@prisma/client";
import SectionReveal from "@/components/ui/SectionReveal";
import GoldButton from "@/components/ui/GoldButton";
import PostCard from "@/components/ui/PostCard";
import NewsletterForm from "@/components/ui/NewsletterForm";
import type { Post } from "@/types";

async function getLatestPosts() {
  try {
    return await prisma.post.findMany({
      where: { status: PostStatus.PUBLISHED, publishedAt: { lte: new Date() } },
      orderBy: { publishedAt: "desc" },
      take: 3,
      select: {
        id: true, title: true, slug: true, excerpt: true,
        coverImage: true, category: true, status: true,
        featured: true, readTime: true, tags: true,
        publishedAt: true, createdAt: true, updatedAt: true,
        content: false,
      },
    });
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const posts = await getLatestPosts();

  return (
    <div className="page-enter">
      {/* ── HERO ───────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #1A1600 0%, #1C2C1D 45%, #0A1200 100%)" }}
      >
        {/* Background Orbs */}
        <div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse-slow"
          style={{ background: "radial-gradient(circle, #8B7500, transparent)" }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full blur-3xl opacity-15 animate-pulse-slow"
          style={{ background: "radial-gradient(circle, #2C5F2D, transparent)", animationDelay: "2s" }}
        />

        {/* Decorative vertical lines */}
        <div className="absolute inset-0 flex justify-around pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-px h-full opacity-5"
              style={{ background: "linear-gradient(to bottom, transparent, #8B7500, transparent)" }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in">
            <div className="h-px w-12 bg-[#8B7500]" />
            <span className="text-xs font-body tracking-[0.3em] uppercase text-[#CBAA20]">
              Kathmandu, Nepal
            </span>
            <div className="h-px w-12 bg-[#8B7500]" />
          </div>

          {/* Main heading */}
          <h1
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-white mb-6 animate-fade-up"
            style={{ animationDelay: "0.15s" }}
          >
            I am{" "}
            <span className="gold-shimmer block">Neeva M. Pradhan</span>
          </h1>

          <p
            className="font-cormorant text-xl sm:text-2xl md:text-3xl text-[#C8BFAA] mb-4 italic animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            {identity.headline}
          </p>

          <p
            className="font-body text-sm tracking-widest uppercase text-[#8A8060] mb-10 animate-fade-up"
            style={{ animationDelay: "0.45s" }}
          >
            {identity.tagline}
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: "0.6s" }}
          >
            <GoldButton href="/about" size="lg">
              Discover More <ArrowRight size={16} />
            </GoldButton>
            <GoldButton href="/contact" variant="outline" size="lg">
              Let&apos;s Talk
            </GoldButton>
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float"
          >
            <span className="text-xs text-[#5A5238] font-body tracking-widest uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-[#8B7500] to-transparent" />
          </div>
        </div>
      </section>

      {/* ── IMPACT STATS ───────────────────────────────────── */}
      <section className="py-16 bg-white border-y border-[#E8D5B7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {impactStats.map((stat, i) => (
              <SectionReveal key={stat.label} delay={i * 80} className="text-center">
                <div
                  className="font-heading text-3xl md:text-4xl font-bold mb-1"
                  style={{ color: "#8B7500" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm font-body font-medium text-[#1C1A14] mb-0.5">{stat.label}</div>
                <div className="text-xs text-[#8A7A5A] font-body">{stat.sub}</div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ──────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <SectionReveal>
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#2C5F2D] to-[#143015] flex items-end"
            >
              {/* Decorative portrait placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-40 h-40 rounded-full border-2 border-[#8B7500]/30 flex items-center justify-center"
                  style={{ background: "rgba(139,117,0,0.1)" }}
                >
                  <span className="font-heading text-5xl text-[#CBAA20]/40">NP</span>
                </div>
              </div>
              <div className="relative z-10 p-6 w-full bg-gradient-to-t from-black/60 to-transparent">
                <p className="font-cormorant text-xl italic text-white/90">
                  &ldquo;{identity.tagline}&rdquo;
                </p>
              </div>
              {/* Gold corner accent */}
              <div
                className="absolute top-0 right-0 w-20 h-20"
                style={{
                  background: "linear-gradient(225deg, rgba(139,117,0,0.3) 0%, transparent 60%)",
                }}
              />
            </div>
          </SectionReveal>

          <SectionReveal delay={150}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#8B7500]" />
              <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">My Story</span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[#1C1A14] mb-6 leading-tight">
              A Mind for Brands,{" "}
              <em className="text-[#8B7500] not-italic font-normal">a Heart for Stories</em>
            </h2>
            <p className="font-body text-[#5A5238] leading-relaxed mb-5 text-lg">
              Before teaching mindfulness, I spent 15+ years in banking as a VP for a U.S. Federal
              Credit Union. My search for deeper purpose led me to spiritual practice, the Art of
              Living, and a life dedicated to helping others reconnect with balance, clarity, and joy.
            </p>
            <p className="font-body text-[#5A5238] leading-relaxed mb-8">
              Today I lead corporate wellness programs across Nepal, serve on the boards of
              organizations I care deeply about, and write — because stories are how we understand
              ourselves and each other.
            </p>
            <GoldButton href="/about">
              Read My Full Journey <ArrowRight size={15} />
            </GoldButton>
          </SectionReveal>
        </div>
      </section>

      {/* ── ORGANIZATIONS ──────────────────────────────────── */}
      <section
        className="py-24"
        style={{ background: "linear-gradient(180deg, #F9F7F2 0%, #F0EAD8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#8B7500]" />
              <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">Purpose-Driven Work</span>
              <div className="h-px w-8 bg-[#8B7500]" />
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[#1C1A14]">
              Organizations I Serve
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {organizations.map((org, i) => (
              <SectionReveal key={org.key} delay={i * 120}>
                <Link href={org.internalPath} className="group block h-full">
                  <div className="h-full bg-white rounded-2xl p-8 border border-[#E8D5B7] card-hover flex flex-col">
                    {/* Colored accent bar */}
                    <div
                      className="h-0.5 w-12 mb-6 rounded-full transition-all duration-300 group-hover:w-full"
                      style={{ background: org.accentColor }}
                    />
                    <p className="text-xs text-[#8A7A5A] font-body tracking-widest uppercase mb-2">
                      Since {org.since}
                    </p>
                    <h3 className="font-heading text-xl font-semibold text-[#1C1A14] mb-2 group-hover:text-[#8B7500] transition-colors leading-snug">
                      {org.name}
                    </h3>
                    <p className="text-xs font-body font-medium mb-4" style={{ color: org.accentColor }}>
                      {org.role}
                    </p>
                    <p className="text-sm text-[#5A5238] font-body leading-relaxed mb-5 flex-1">
                      {org.description}
                    </p>
                    <p className="text-xs text-[#8A7A5A] font-body bg-[#F9F7F2] rounded-lg px-3 py-2 border border-[#E8D5B7]">
                      {org.highlight}
                    </p>
                    <div className="mt-5 flex items-center gap-1 text-xs font-body group-hover:text-[#8B7500] text-[#8A7A5A] transition-colors">
                      Learn more
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED BOOK ──────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1A1600 0%, #2C1A00 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl"
            style={{ background: "#8B7500" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <div className="flex items-center gap-3 mb-4">
                <BookOpen size={16} className="text-[#CBAA20]" />
                <span className="text-xs text-[#CBAA20] tracking-widest uppercase font-body">Featured Book</span>
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-semibold text-white mb-3 leading-tight">
                {featuredBook.title}
              </h2>
              <p className="font-cormorant text-xl italic text-[#CBAA20] mb-6">
                {featuredBook.subtitle}
              </p>
              <p className="font-body text-[#C8BFAA] leading-relaxed mb-6">
                {featuredBook.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {featuredBook.themes.map((theme) => (
                  <span
                    key={theme}
                    className="text-xs font-body px-3 py-1 rounded-full border border-[#8B7500]/30 text-[#CBAA20]/80"
                  >
                    {theme}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 flex-wrap">
                <GoldButton href={featuredBook.amazonUrl} external size="md">
                  Buy on Amazon
                </GoldButton>
                <GoldButton href="/writings" variant="outline" size="md">
                  Explore Writings
                </GoldButton>
              </div>
            </SectionReveal>

            <SectionReveal delay={150} className="flex justify-center">
              <div
                className="relative w-64 h-88 rounded-2xl shadow-gold-lg border border-[#8B7500]/30 animate-float"
                style={{
                  background: "linear-gradient(135deg, #2A2200 0%, #8B7500 50%, #4A3800 100%)",
                }}
              >
                <div className="absolute inset-4 rounded-xl border border-[#CBAA20]/30 flex flex-col items-center justify-center text-center p-4">
                  <p className="font-cormorant text-2xl italic text-[#CBAA20] leading-tight mb-2">
                    The Best of Both Worlds
                  </p>
                  <div className="w-8 h-px bg-[#8B7500] my-3" />
                  <p className="font-body text-xs text-[#C8BFAA] tracking-wide">
                    Neeva Mathema Pradhan
                  </p>
                  <p className="font-body text-xs text-[#8A7A5A] mt-1">Mascot Books, 2015</p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionReveal className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#8B7500]" />
              <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">Impact</span>
              <div className="h-px w-8 bg-[#8B7500]" />
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[#1C1A14]">
              Voices of Transformation
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <SectionReveal key={t.author} delay={i * 100}>
                <div className="h-full bg-[#F9F7F2] rounded-2xl p-8 border border-[#E8D5B7] relative">
                  <div className="absolute top-6 right-6 text-5xl text-[#E8D5B7] font-heading leading-none select-none">
                    {'"'}
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={12} fill="#CBAA20" color="#CBAA20" />
                    ))}
                  </div>
                  <p className="font-body text-[#3A3520] leading-relaxed mb-6 text-sm italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="border-t border-[#E8D5B7] pt-4">
                    <p className="font-body font-medium text-[#1C1A14] text-sm">{t.author}</p>
                    <p className="font-body text-xs text-[#8A7A5A]">{t.role}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── LATEST WRITINGS ───────────────────────────────── */}
      {posts.length > 0 && (
        <section
          className="py-24"
          style={{ background: "linear-gradient(180deg, #F9F7F2 0%, #F0EAD8 100%)" }}
        >
          <div className="max-w-7xl mx-auto px-6">
            <SectionReveal className="flex items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-8 bg-[#8B7500]" />
                  <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">Latest</span>
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[#1C1A14]">
                  From the Desk
                </h2>
              </div>
              <Link
                href="/writings"
                className="hidden sm:flex items-center gap-2 text-sm font-body text-[#8B7500] hover:gap-3 transition-all"
              >
                All Writings <ArrowRight size={15} />
              </Link>
            </SectionReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {(posts as unknown as Post[]).map((post, i) => (
                <SectionReveal key={post.id} delay={i * 100}>
                  <PostCard post={post} />
                </SectionReveal>
              ))}
            </div>

            <div className="text-center mt-10 sm:hidden">
              <GoldButton href="/writings" variant="outline">
                All Writings <ArrowRight size={15} />
              </GoldButton>
            </div>
          </div>
        </section>
      )}

      {/* ── NEWSLETTER ────────────────────────────────────── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #143015 0%, #2C5F2D 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute bottom-0 right-0 w-64 h-64 rounded-full blur-3xl"
            style={{ background: "#8B7500" }}
          />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <div className="text-[#CBAA20] text-2xl mb-4">✦</div>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white mb-3">
            Reflections in Your Inbox
          </h2>
          <p className="font-body text-[#C8BFAA] mb-8 leading-relaxed">
            Occasional thoughts on mindfulness, culture, leadership, and living well — delivered
            with intention.
          </p>
          <NewsletterForm />
          <p className="text-xs text-[#6A8060] mt-4 font-body">
            No spam, ever. Unsubscribe any time.
          </p>
        </div>
      </section>
    </div>
  );
}
