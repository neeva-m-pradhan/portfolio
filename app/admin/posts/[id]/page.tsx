import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PostForm from "@/components/admin/PostForm";
import type { Metadata } from "next";
import type { Post } from "@/types";

interface Props {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = { title: "Edit Post" };

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  let post;
  try {
    post = await prisma.post.findUnique({ where: { id } });
  } catch {
    notFound();
  }
  if (!post) notFound();

  // Convert Prisma dates to serializable format
  const serialized: Post = {
    ...post,
    category: post.category as Post["category"],
    status: post.status as Post["status"],
    publishedAt: post.publishedAt ? new Date(post.publishedAt) : null,
    createdAt: new Date(post.createdAt),
    updatedAt: new Date(post.updatedAt),
  };

  return <PostForm mode="edit" initialData={serialized} />;
}
