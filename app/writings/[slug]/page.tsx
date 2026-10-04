import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Tag, ExternalLink } from "lucide-react";
import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { PostStatus } from "@prisma/client";
import { formatDate, parseTags, categoryColors, categoryLabels } from "@/lib/utils";
import SectionReveal from "@/components/ui/SectionReveal";
import GoldButton from "@/components/ui/GoldButton";
import YouTubeEmbed from "@/components/ui/YouTubeEmbed";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { Metadata } from "next";

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

const getPost = cache(async (slug: string) => {
  try {
    return await prisma.post.findFirst({
      where: { slug, status: PostStatus.PUBLISHED },
    });
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const tags = parseTags(post.tags);
  const catStyle = categoryColors[post.category] ?? categoryColors.WRITING;

  // Fetch 2 related posts
  let related: { id: string; title: string; slug: string; excerpt: string; readTime: number; publishedAt: Date | null }[] = [];
  try {
    related = await prisma.post.findMany({
      where: {
        status: PostStatus.PUBLISHED,
        category: post.category,
        id: { not: post.id },
      },
      take: 2,
      orderBy: { publishedAt: "desc" },
      select: { id: true, title: true, slug: true, excerpt: true, readTime: true, publishedAt: true },
    });
  } catch {
    related = [];
  }

  return (
    <div className="page-enter pt-[var(--nav-height)]">
      {/* Hero */}
      <section
        className="pt-16 pb-12 relative overflow-hidden grain-overlay"
        style={{ background: "linear-gradient(160deg, #1A1600 0%, #1C2C1D 70%, #0A1200 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <Link
            href="/writings"
            className="inline-flex items-center gap-2 text-xs text-[#CBAA20] hover:text-[#F0E49A] transition-colors font-body mb-8 group"
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
            Back to Writings
          </Link>

          <div className="flex items-center gap-3 mb-5">
            <span
              className={`text-xs font-body font-medium px-3 py-1 rounded-full border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
            >
              {categoryLabels[post.category]}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-5 leading-tight animate-fade-up">
            {post.title}
          </h1>

          <p className="font-body text-[#C8BFAA] text-lg leading-relaxed mb-6 max-w-2xl animate-fade-up" style={{ animationDelay: "0.15s" }}>
            {post.excerpt}
          </p>

          <div className="flex items-center gap-5 text-xs text-[#8A8060] font-body">
            <span className="flex items-center gap-1.5">
              <Clock size={12} />
              {post.readTime} min read
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={12} />
              {formatDate(post.publishedAt)}
            </span>
          </div>
        </div>
      </section>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-10">
          {post.videoUrl ? (
            <YouTubeEmbed videoId={post.videoUrl} title={post.title} />
          ) : (
            <ImagePlaceholder
              width={1200}
              height={630}
              label="Cover image"
              src={post.coverImage}
              alt={post.title}
              sizes="(max-width: 768px) 100vw, 720px"
              preload
            />
          )}
        </div>

        <div
          className="prose-content font-body text-[#3A3520] text-base leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.externalLink && (
          <div className="mt-8">
            <a
              href={post.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-body font-medium text-[#8B7500] hover:text-[#CBAA20] transition-colors border border-[#E8D5B7] rounded-lg px-4 py-2.5"
            >
              {post.externalLinkLabel || "View More"} <ExternalLink size={14} />
            </a>
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-[#E8D5B7]">
            <div className="flex items-center gap-2 flex-wrap">
              <Tag size={14} className="text-[#8A7A5A]" />
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-body text-[#5A5238] bg-[#F0EAD8] px-3 py-1 rounded-full border border-[#E8D5B7]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Author Box */}
        <div className="mt-12 bg-[#F9F7F2] rounded-2xl p-8 border border-[#E8D5B7]">
          <div className="flex items-start gap-5">
            <div
              className="w-16 h-16 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-heading text-[#CBAA20]"
              style={{ background: "linear-gradient(135deg, #1C1A14, #2C5F2D)" }}
            >
              NP
            </div>
            <div>
              <p className="font-heading text-base font-semibold text-[#1C1A14] mb-0.5">
                Neeva M. Pradhan
              </p>
              <p className="font-body text-xs text-[#8B7500] mb-2">Author · Philanthropist · Mindfulness Leader</p>
              <p className="font-body text-sm text-[#5A5238] leading-relaxed">
                An author, lifelong seeker, and philanthropist dedicated to bridging cultures,
                preserving heritage, and cultivating inner excellence.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs text-[#8B7500] tracking-widest uppercase font-body">Continue Reading</span>
              <div className="h-px flex-1 bg-[#E8D5B7]" />
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {related.map((r) => (
                <Link key={r.id} href={`/writings/${r.slug}`} className="group block">
                  <div className="bg-white rounded-xl p-6 border border-[#E8D5B7] card-hover">
                    <h3 className="font-heading text-lg font-semibold text-[#1C1A14] mb-2 group-hover:text-[#8B7500] transition-colors line-clamp-2">
                      {r.title}
                    </h3>
                    <p className="font-body text-sm text-[#5A5238] mb-3 line-clamp-2">{r.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-[#8A7A5A] font-body">
                      <span>{r.readTime} min read</span>
                      <span>{formatDate(r.publishedAt)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </section>
      )}

      <div className="text-center pb-16">
        <GoldButton href="/writings" variant="outline">
          <ArrowLeft size={15} /> All Writings
        </GoldButton>
      </div>
    </div>
  );
}
