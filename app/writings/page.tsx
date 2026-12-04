import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PostStatus, type Prisma } from "@prisma/client";
import PostCard from "@/components/ui/PostCard";
import SectionReveal from "@/components/ui/SectionReveal";
import NewsletterForm from "@/components/ui/NewsletterForm";
import GoldButton from "@/components/ui/GoldButton";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { featuredBook, identity } from "@/lib/data";
import { ExternalLink, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { CATEGORIES, isCategory, labelFor } from "@/lib/categories";
import { parsePage, searchFilter } from "@/lib/post-query";
import type { Post } from "@/types";

export const metadata = {
  title: "Writings",
  description: "Memoirs, articles, and reflections on culture, identity, mindfulness, and bridging East and West.",
};

const PAGE_SIZE = 9;

const listSelect = {
  id: true, title: true, slug: true, excerpt: true,
  coverImage: true, category: true, status: true,
  featured: true, readTime: true, tags: true,
  publishedAt: true, createdAt: true, updatedAt: true,
} satisfies Prisma.PostSelect;

const publishedNow = (): Prisma.PostWhereInput => ({
  status: PostStatus.PUBLISHED,
  publishedAt: { lte: new Date() },
});

async function getPosts(opts: { page: number; category: string | null; q: string; browse: boolean }) {
  // "Browse" (no filters, page 1) shows featured posts on top, so the paginated list excludes them.
  // Any filter/search shows one flat, paginated list of everything that matches.
  const published = publishedNow();
  const where: Prisma.PostWhereInput = {
    ...published,
    ...(opts.category && { category: opts.category }),
    ...(opts.q && searchFilter(opts.q)),
    ...(opts.browse && { featured: false }),
  };
  try {
    const [featured, rest, total] = await Promise.all([
      opts.browse
        ? prisma.post.findMany({
            where: { ...published, featured: true },
            orderBy: { publishedAt: "desc" },
            select: listSelect,
          })
        : Promise.resolve([]),
      prisma.post.findMany({
        where,
        orderBy: { publishedAt: "desc" },
        skip: (opts.page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
        select: listSelect,
      }),
      prisma.post.count({ where }),
    ]);
    return { featured, rest, total };
  } catch {
    return { featured: [], rest: [], total: 0 };
  }
}

function writingsHref(params: { category?: string | null; q?: string; page?: number }) {
  const sp = new URLSearchParams();
  if (params.category) sp.set("category", params.category);
  if (params.q) sp.set("q", params.q);
  if (params.page && params.page > 1) sp.set("page", String(params.page));
  const qs = sp.toString();
  return qs ? `/writings?${qs}` : "/writings";
}

function pageWindow(current: number, last: number): number[] {
  const start = Math.max(1, Math.min(current - 2, last - 4));
  const end = Math.min(last, start + 4);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default async function WritingsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const categoryParam = first(sp.category);
  const category = isCategory(categoryParam) ? categoryParam : null;
  const q = (first(sp.q) ?? "").trim().slice(0, 100);
  const requestedPage = parsePage(first(sp.page));
  const filtered = Boolean(category || q);
  const browse = !filtered && requestedPage === 1;

  const { featured: featuredRaw, rest: restRaw, total } = await getPosts({
    page: requestedPage,
    category,
    q,
    browse,
  });
  // Out-of-range page (e.g. a stale link): send to the last real page.
  if (total > 0 && requestedPage > Math.max(1, Math.ceil(total / PAGE_SIZE))) {
    redirect(writingsHref({ category, q, page: Math.ceil(total / PAGE_SIZE) }));
  }
  const featured = featuredRaw as unknown as Post[];
  const rest = restRaw as unknown as Post[];
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = requestedPage;
  const hasAny = featured.length > 0 || total > 0;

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
            <ImagePlaceholder
              width={512}
              height={704}
              src={featuredBook.cover}
              tone="dark"
              alt={`${featuredBook.title} book cover`}
              sizes="96px"
              rounded="rounded-xl"
              className="w-24 flex-shrink-0 shadow-gold"
            />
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
        {/* Filters */}
        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
            {[{ key: null, label: "All" }, ...CATEGORIES].map((c) => {
              const active = (c.key ?? null) === category;
              return (
                <Link
                  key={c.key ?? "all"}
                  href={writingsHref({ category: c.key, q })}
                  aria-current={active ? "page" : undefined}
                  className={`px-4 py-1.5 rounded-full text-xs font-body font-medium border transition-colors ${
                    active
                      ? "bg-[#8B7500] border-[#8B7500] text-white"
                      : "bg-white border-[#E8D5B7] text-[#5A5238] hover:border-[#8B7500] hover:text-[#8B7500]"
                  }`}
                >
                  {c.label}
                </Link>
              );
            })}
          </nav>

          <form action="/writings" method="get" role="search" className="relative w-full lg:w-72">
            {category && <input type="hidden" name="category" value={category} />}
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A7A5A]" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              maxLength={100}
              placeholder="Search writings"
              aria-label="Search writings"
              className="w-full pl-9 pr-4 py-2 rounded-full border border-[#E8D5B7] bg-white text-sm font-body text-[#1C1A14] placeholder-[#B0A080] focus:outline-none focus:border-[#8B7500]"
            />
          </form>
        </div>

        {filtered && (
          <p className="mb-8 text-sm font-body text-[#5A5238]" aria-live="polite">
            {total} {total === 1 ? "result" : "results"}
            {category && <> in <strong>{labelFor(category)}</strong></>}
            {q && <> for &ldquo;{q}&rdquo;</>}
            {" · "}
            <Link href="/writings" className="text-[#8B7500] hover:underline">Clear</Link>
          </p>
        )}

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
                  {filtered ? "Results" : featured.length > 0 ? "More Writings" : "All Writings"}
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

        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-14 flex items-center justify-center gap-2 text-sm font-body">
            {page > 1 ? (
              <Link
                href={writingsHref({ category, q, page: page - 1 })}
                rel="prev"
                className="flex items-center gap-1 px-3 py-2 rounded-full border border-[#E8D5B7] bg-white text-[#5A5238] hover:border-[#8B7500] hover:text-[#8B7500] transition-colors"
              >
                <ChevronLeft size={14} /> Prev
              </Link>
            ) : (
              <span className="flex items-center gap-1 px-3 py-2 text-[#C8BFAA]"><ChevronLeft size={14} /> Prev</span>
            )}
            {pageWindow(page, totalPages).map((n) => (
              <Link
                key={n}
                href={writingsHref({ category, q, page: n })}
                aria-current={n === page ? "page" : undefined}
                className={`w-9 h-9 flex items-center justify-center rounded-full border transition-colors ${
                  n === page
                    ? "bg-[#8B7500] border-[#8B7500] text-white"
                    : "bg-white border-[#E8D5B7] text-[#5A5238] hover:border-[#8B7500] hover:text-[#8B7500]"
                }`}
              >
                {n}
              </Link>
            ))}
            {page < totalPages ? (
              <Link
                href={writingsHref({ category, q, page: page + 1 })}
                rel="next"
                className="flex items-center gap-1 px-3 py-2 rounded-full border border-[#E8D5B7] bg-white text-[#5A5238] hover:border-[#8B7500] hover:text-[#8B7500] transition-colors"
              >
                Next <ChevronRight size={14} />
              </Link>
            ) : (
              <span className="flex items-center gap-1 px-3 py-2 text-[#C8BFAA]">Next <ChevronRight size={14} /></span>
            )}
          </nav>
        )}

        {!hasAny && (
          <div className="text-center py-20">
            {filtered ? (
              <>
                <p className="font-heading text-3xl text-[#C8BFAA] mb-3">Nothing found</p>
                <p className="font-body text-[#8A7A5A] text-sm">
                  Try a different search or{" "}
                  <Link href="/writings" className="text-[#8B7500] hover:underline">view all writings</Link>.
                </p>
              </>
            ) : (
              <>
                <p className="font-heading text-3xl text-[#C8BFAA] mb-3">More coming soon</p>
                <p className="font-body text-[#8A7A5A] text-sm">
                  New reflections are being written. Check back soon.
                </p>
              </>
            )}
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
