export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage: string | null;
  videoUrl: string | null;
  externalLink: string | null;
  externalLinkLabel: string | null;
  category: Category;
  status: PostStatus;
  featured: boolean;
  readTime: number;
  tags: string; // JSON string
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type Category = "WRITING" | "MINDFULNESS" | "CULTURE" | "LEADERSHIP" | "PHILANTHROPY" | "PERSONAL";
export type PostStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface PostFormData {
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  videoUrl?: string;
  externalLink?: string;
  externalLinkLabel?: string;
  category: Category;
  status: PostStatus;
  featured: boolean;
  tags: string[];
}

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedPosts {
  posts: Post[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
