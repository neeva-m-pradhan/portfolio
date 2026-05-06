import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { PostStatus } from "@prisma/client";
import PostCard from "@/components/ui/PostCard";
import SectionReveal from "@/components/ui/SectionReveal";
import NewsletterForm from "@/components/ui/NewsletterForm";
import GoldButton from "@/components/ui/GoldButton";
import { featuredBook, identity } from "@/lib/data";
import { ExternalLink } from "lucide-react";
import type { Post } from "@/types";

export const metadata = {
  title: "Writings",
  description: "Memoirs, articles, and reflections on culture, identity, mindfulness, and bridging East and West.",
};

async function getPosts() {
  try {
    return await prisma.post.findMany({
      where: { status: PostStatus.PUBLISHED, publishedAt: { lte: new Date() } },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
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

export default async function WritingsPage() {
  const posts = await getPosts();
  const featured = (posts as unknown as Post[]).filter((p) => p.featured);
  const rest = (posts as unknown as Post[]).filter((p) => !p.featured);

  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="py-24 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #1A1600 0%, #1C2C1D 60%, #0A1200 100%)" }}
      >
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs text-[#CBAA20] tracking-widest uppercase font-body mb-4 animate-fade-in">
            Writings & Publications
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-semibold text-white mb-4 animate-fade-up">
            Thoughts from Behind{" "}
            <em className="text-[#CBAA20] not-italic">the Creative Curtain</em>
          </h1>
          <p
            className="font-body text-[#C8BFAA] max-w-2xl mx-auto text-lg leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Reflections on culture, identity, mindfulness, and the art of living fully — between
            two worlds and within one self.
          </p>
        </div>
      </section>

      {/* Featured Book Banner */}
      <section className="bg-white border-b border-[#E8D5B7] py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#F9F7F2] rounded-2xl p-6 border border-[#E8D5B7]">
            <div
              className="w-24 h-32 rounded-xl flex-shrink-0 flex items-center justify-center text-center shadow-gold"
              style={{ background: "linear-gradient(135deg, #2A2200, #8B7500)" }}
            >
              <span className="font-cormorant text-sm italic text-[#F0E49A] px-2 leading-tight">
                The Best of<br />Both Worlds
              </span>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <p className="text-xs text-[#8B7500] tracking-widest uppercase font-body mb-1">Published Work</p>
              <h2 className="font-heading text-xl font-semibold text-[#1C1A14] mb-1">
                {featuredBook.title}
              </h2>
              <p className="font-cormorant text-base italic text-[#8B7500] mb-2">
                {featuredBook.subtitle}
              </p>
              <p className="font-body text-sm text-[#5A5238] mb-3 max-w-xl line-clamp-2">
                {featuredBook.description}
              </p>
              <GoldButton href={featuredBook.amazonUrl} external size="sm">
                <ExternalLink size={12} /> Get on Amazon
              </GoldButton>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Featured Posts */}
        {featured.length > 0 && (
          <div className="mb-16">
            <SectionReveal className="mb-8">
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">Featured</span>
                <div className="h-px flex-1 bg-[#E8D5B7]" />
              </div>
            </SectionReveal>
            <div className="grid md:grid-cols-2 gap-8">
              {featured.map((post, i) => (
                <SectionReveal key={post.id} delay={i * 100}>
                  <PostCard post={post} featured />
                </SectionReveal>
              ))}
            </div>
          </div>
        )}

        {/* All Posts */}
        {rest.length > 0 && (
          <div>
            <SectionReveal className="mb-8">
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">
                  {featured.length > 0 ? "More Writings" : "All Writings"}
                </span>
                <div className="h-px flex-1 bg-[#E8D5B7]" />
              </div>
            </SectionReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((post, i) => (
                <SectionReveal key={post.id} delay={i * 80}>
                  <PostCard post={post} />
                </SectionReveal>
              ))}
            </div>
          </div>
        )}

        {posts.length === 0 && (
          <div className="text-center py-20">
            <p className="font-heading text-3xl text-[#C8BFAA] mb-3">More coming soon</p>
            <p className="font-body text-[#8A7A5A] text-sm">
              New reflections are being written. Check back soon.
            </p>
          </div>
        )}
      </div>

      {/* Newsletter */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #143015 0%, #2C5F2D 100%)" }}
      >
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <div className="text-[#CBAA20] text-2xl mb-4">✦</div>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-white mb-3">
            Stay in the Conversation
          </h2>
          <p className="font-body text-[#C8BFAA] mb-8">
            New essays and reflections delivered to your inbox — occasionally, intentionally.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
