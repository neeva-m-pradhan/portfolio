import Link from "next/link";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { Clock, Tag } from "lucide-react";
import { formatDate, parseTags, categoryColors, categoryLabels } from "@/lib/utils";
import type { Post } from "@/types";

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const tags = parseTags(post.tags);
  const catStyle = categoryColors[post.category] ?? categoryColors.WRITING;

  if (featured) {
    return (
      <Link href={`/writings/${post.slug}`} className="group block">
        <article className="relative overflow-hidden rounded-2xl bg-white border border-[#E8D5B7] card-hover">
          {/* Decorative gradient bar */}
          <div
            className="h-1 w-full"
            style={{ background: "linear-gradient(to right, #8B7500, #CBAA20, #2C5F2D)" }}
          />

          {post.coverImage && (
            <ImagePlaceholder
              width={1200}
              height={630}
              src={post.coverImage}
              alt=""
              rounded="rounded-none"
              sizes="(max-width: 768px) 100vw, 600px"
            />
          )}

          <div className="p-8">
            {/* Category badge */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`text-xs font-body font-medium px-3 py-1 rounded-full border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
              >
                {categoryLabels[post.category]}
              </span>
              {post.featured && (
                <span className="text-xs font-body text-[#8B7500] bg-[#F9F0CC] px-2 py-0.5 rounded-full border border-[#E8D5B7]">
                  ✦ Featured
                </span>
              )}
            </div>

            <h3 className="font-heading text-2xl font-semibold text-[#1C1A14] mb-3 group-hover:text-[#8B7500] transition-colors leading-snug">
              {post.title}
            </h3>

            <p className="text-[#5A5238] font-body text-sm leading-relaxed mb-5 line-clamp-3">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-[#8A7A5A] font-body">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {post.readTime} min read
                </span>
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              <span className="text-xs font-body text-[#8B7500] group-hover:translate-x-1 transition-transform inline-block">
                Read more →
              </span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/writings/${post.slug}`} className="group block">
      <article className="h-full rounded-xl bg-white border border-[#E8D5B7] overflow-hidden card-hover flex flex-col">
        {post.coverImage && (
          <ImagePlaceholder
            width={1200}
            height={630}
            src={post.coverImage}
            alt=""
            rounded="rounded-none"
            sizes="(max-width: 640px) 100vw, 400px"
          />
        )}
        <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`text-xs font-body font-medium px-2.5 py-0.5 rounded-full ${catStyle.bg} ${catStyle.text}`}
          >
            {categoryLabels[post.category]}
          </span>
        </div>

        <h3 className="font-heading text-lg font-semibold text-[#1C1A14] mb-2 group-hover:text-[#8B7500] transition-colors leading-snug line-clamp-2">
          {post.title}
        </h3>

        <p className="text-[#5A5238] font-body text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
          {post.excerpt}
        </p>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs text-[#8A7A5A] bg-[#F9F7F2] px-2 py-0.5 rounded-full border border-[#E8D5B7] font-body"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-[#8A7A5A] font-body mt-auto pt-3 border-t border-[#F0EAD8]">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {post.readTime} min
          </span>
          <span>{formatDate(post.publishedAt)}</span>
        </div>
        </div>
      </article>
    </Link>
  );
}
