import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSlug, calculateReadTime } from "@/lib/utils";
import { sanitizePostContent } from "@/lib/sanitize";
import { normalizeYouTubeUrl } from "@/lib/youtube";
import { PostStatus } from "@prisma/client";
import { isCategory, DEFAULT_CATEGORY } from "@/lib/categories";
import { requireAdmin } from "@/lib/auth";
import { parsePage, searchFilter } from "@/lib/post-query";
import type { Prisma } from "@prisma/client";

// GET /api/posts - Fetch published posts (public) or all posts (admin)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parsePage(searchParams.get("page"));
    const pageSize = Math.min(Math.max(parsePage(searchParams.get("pageSize") ?? "9"), 1), 100);
    const categoryParam = searchParams.get("category");
    const category = isCategory(categoryParam) ? categoryParam : null;
    const status = searchParams.get("status") as PostStatus | null;
    const featured = searchParams.get("featured");
    const search = searchFilter(searchParams.get("q"));
    const adminParam = searchParams.get("admin") === "true";

    // Admin flag requires authentication
    let admin = false;
    if (adminParam) {
      const authError = await requireAdmin();
      if (authError) return authError;
      admin = true;
    }

    const skip = (page - 1) * pageSize;

    const where: Prisma.PostWhereInput = {};

    if (!admin) {
      where.status = PostStatus.PUBLISHED;
      where.publishedAt = { lte: new Date() };
    } else if (status) {
      where.status = status;
    }

    if (category) where.category = category;
    if (featured === "true") where.featured = true;
    if (search) Object.assign(where, search);

    // Admin lists show most recently edited first; the public site orders by publish date.
    const orderBy: Prisma.PostOrderByWithRelationInput[] = admin
      ? [{ updatedAt: "desc" }]
      : [{ publishedAt: "desc" }, { createdAt: "desc" }];

    const [posts, total, grouped, featuredCount] = await Promise.all([
      prisma.post.findMany({
        where,
        skip,
        take: pageSize,
        orderBy,
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          coverImage: true,
          category: true,
          status: true,
          featured: true,
          readTime: true,
          tags: true,
          publishedAt: true,
          createdAt: true,
          updatedAt: true,
          // list views never need the full body
        },
      }),
      prisma.post.count({ where }),
      // Dashboard tab counts ignore the status filter but respect category + search.
      admin
        ? prisma.post.groupBy({ by: ["status"], where: { ...where, status: undefined }, _count: true })
        : Promise.resolve([]),
      admin ? prisma.post.count({ where: { ...where, status: undefined, featured: true } }) : Promise.resolve(0),
    ]);

    const counts = admin
      ? {
          ALL: grouped.reduce((n, g) => n + g._count, 0),
          PUBLISHED: grouped.find((g) => g.status === "PUBLISHED")?._count ?? 0,
          DRAFT: grouped.find((g) => g.status === "DRAFT")?._count ?? 0,
          ARCHIVED: grouped.find((g) => g.status === "ARCHIVED")?._count ?? 0,
          featured: featuredCount,
        }
      : undefined;

    return NextResponse.json({
      posts,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
      ...(counts && { counts }),
    });
  } catch (error) {
    console.error("GET /api/posts error:", error);
    return NextResponse.json({ posts: [], total: 0, page: 1, pageSize: 9, totalPages: 0 });
  }
}

// POST /api/posts - Create a new post (admin only)
export async function POST(req: NextRequest) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const body = await req.json();
    const { title, excerpt, content, coverImage, category, status, featured, tags, videoUrl, externalLink, externalLinkLabel } = body;

    if (!title || !excerpt || !content) {
      return NextResponse.json({ error: "Title, excerpt, and content are required." }, { status: 400 });
    }

    if (category !== undefined && !isCategory(category)) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 });
    }

    const sanitizedContent = sanitizePostContent(content);
    const slug = createSlug(title);
    const readTime = calculateReadTime(sanitizedContent);

    // Check slug uniqueness
    const existing = await prisma.post.findUnique({ where: { slug } });
    const finalSlug = existing ? `${slug}-${Date.now()}` : slug;

    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        slug: finalSlug,
        excerpt: excerpt.trim(),
        content: sanitizedContent,
        coverImage: coverImage || null,
        videoUrl: normalizeYouTubeUrl(videoUrl),
        externalLink: externalLink?.trim() || null,
        externalLinkLabel: externalLinkLabel?.trim() || null,
        category: category ?? DEFAULT_CATEGORY,
        status: status as PostStatus,
        featured: Boolean(featured),
        readTime,
        tags: JSON.stringify(Array.isArray(tags) ? tags : []),
        publishedAt: status === PostStatus.PUBLISHED ? new Date() : null,
      },
    });

    return NextResponse.json({ data: post, message: "Post created successfully." }, { status: 201 });
  } catch (error) {
    console.error("POST /api/posts error:", error);
    return NextResponse.json({ error: "Failed to create post." }, { status: 500 });
  }
}
