import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateReadTime } from "@/lib/utils";
import { sanitizePostContent } from "@/lib/sanitize";
import { normalizeYouTubeUrl } from "@/lib/youtube";
import { PostStatus } from "@prisma/client";
import { isCategory } from "@/lib/categories";
import { requireAdmin } from "@/lib/auth";

type Ctx = { params: Promise<{ id: string }> };

// GET /api/posts/[id] - Fetch single post by id or slug
export async function GET(req: NextRequest, { params }: Ctx) {
  try {
    const { id } = await params;

    const post = await prisma.post.findFirst({
      where: { OR: [{ id }, { slug: id }] },
    });

    if (!post) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    return NextResponse.json({ data: post });
  } catch (error) {
    console.error("GET /api/posts/[id] error:", error);
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
}

// PATCH /api/posts/[id] - Update a post (admin only)
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { id } = await params;
    const body = await req.json();
    const { title, excerpt, content, coverImage, category, status, featured, tags, videoUrl, externalLink, externalLinkLabel } = body;

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    if (category !== undefined && !isCategory(category)) {
      return NextResponse.json({ error: "Invalid category." }, { status: 400 });
    }

    const updates: Record<string, unknown> = {};

    if (title !== undefined) updates.title = title.trim();
    if (excerpt !== undefined) updates.excerpt = excerpt.trim();
    if (content !== undefined) {
      const sanitizedContent = sanitizePostContent(content);
      updates.content = sanitizedContent;
      updates.readTime = calculateReadTime(sanitizedContent);
    }
    if (coverImage !== undefined) updates.coverImage = coverImage || null;
    if (videoUrl !== undefined) updates.videoUrl = normalizeYouTubeUrl(videoUrl);
    if (externalLink !== undefined) updates.externalLink = externalLink?.trim() || null;
    if (externalLinkLabel !== undefined) updates.externalLinkLabel = externalLinkLabel?.trim() || null;
    if (category !== undefined) updates.category = category;
    if (featured !== undefined) updates.featured = Boolean(featured);
    if (tags !== undefined) updates.tags = JSON.stringify(Array.isArray(tags) ? tags : []);

    if (status !== undefined) {
      updates.status = status as PostStatus;
      if (status === PostStatus.PUBLISHED && !existing.publishedAt) {
        updates.publishedAt = new Date();
      }
      if (status === PostStatus.DRAFT) {
        updates.publishedAt = null;
      }
    }

    const post = await prisma.post.update({ where: { id }, data: updates });

    return NextResponse.json({ data: post, message: "Post updated successfully." });
  } catch (error) {
    console.error("PATCH /api/posts/[id] error:", error);
    return NextResponse.json({ error: "Failed to update post." }, { status: 500 });
  }
}

// DELETE /api/posts/[id] - Delete a post (admin only)
export async function DELETE(req: NextRequest, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    const { id } = await params;

    const existing = await prisma.post.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    await prisma.post.delete({ where: { id } });

    return NextResponse.json({ message: "Post deleted successfully." });
  } catch (error) {
    console.error("DELETE /api/posts/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete post." }, { status: 500 });
  }
}
