"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PenSquare, FileText, Eye, Trash2, Plus, LogOut,
  TrendingUp, BookOpen, Star, Archive, Edit3, Home
} from "lucide-react";
import { formatDateShort } from "@/lib/utils";
import { labelFor, colorsFor } from "@/lib/categories";
import type { Post } from "@/types";

type TabFilter = "ALL" | "PUBLISHED" | "DRAFT" | "ARCHIVED";

export default function AdminDashboard() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<TabFilter>("ALL");
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ admin: "true", pageSize: "100" });
    if (filter !== "ALL") params.set("status", filter);
    const res = await fetch(`/api/posts?${params}`);
    const data = await res.json();
    setPosts(data.posts ?? []);
    setLoading(false);
  }, [filter]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    await fetchPosts();
    setDeleting(null);
  };

  const handleTogglePublish = async (post: Post) => {
    const newStatus = post.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    await fetch(`/api/posts/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    await fetchPosts();
  };

  const stats = {
    total: posts.length,
    published: posts.filter((p) => p.status === "PUBLISHED").length,
    drafts: posts.filter((p) => p.status === "DRAFT").length,
    featured: posts.filter((p) => p.featured).length,
  };

  const tabs: { key: TabFilter; label: string; count: number }[] = [
    { key: "ALL", label: "All Posts", count: stats.total },
    { key: "PUBLISHED", label: "Published", count: stats.published },
    { key: "DRAFT", label: "Drafts", count: stats.drafts },
    { key: "ARCHIVED", label: "Archived", count: posts.filter((p) => p.status === "ARCHIVED").length },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Topbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="font-heading text-base font-semibold text-gray-900">Admin Panel</span>
              <span className="text-xs text-gray-400 font-body">Neeva M. Pradhan</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 transition-colors font-body px-3 py-1.5 rounded-lg hover:bg-gray-100"
            >
              <Home size={13} /> View Site
            </Link>
            <div className="w-px h-5 bg-gray-200" />
            <button
              onClick={async () => {
                await fetch("/api/auth/logout", { method: "POST" });
                router.push("/admin/login");
              }}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-600 transition-colors font-body px-3 py-1.5 rounded-lg hover:bg-red-50"
            >
              <LogOut size={13} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Posts", value: stats.total, icon: FileText, color: "text-blue-600 bg-blue-50" },
            { label: "Published", value: stats.published, icon: Eye, color: "text-green-600 bg-green-50" },
            { label: "Drafts", value: stats.drafts, icon: Edit3, color: "text-amber-600 bg-amber-50" },
            { label: "Featured", value: stats.featured, icon: Star, color: "text-purple-600 bg-purple-50" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon size={18} />
              </div>
              <div>
                <div className="font-heading text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-xs text-gray-500 font-body">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Header + New Post */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-2xl font-semibold text-gray-900">Posts & Writings</h1>
          <Link
            href="/admin/posts/new"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-medium text-white transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
          >
            <Plus size={15} /> New Post
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white rounded-lg border border-gray-200 p-1 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-body font-medium transition-all ${
                filter === tab.key
                  ? "bg-gray-900 text-white"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {tab.label}
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  filter === tab.key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Posts Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="py-20 text-center text-gray-400 font-body text-sm">Loading...</div>
          ) : posts.length === 0 ? (
            <div className="py-20 text-center">
              <BookOpen size={32} className="mx-auto text-gray-300 mb-3" />
              <p className="font-body text-gray-500 text-sm">No posts yet.</p>
              <Link href="/admin/posts/new" className="inline-block mt-3 text-sm font-body text-[#8B7500] hover:underline">
                Create your first post →
              </Link>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide">Title</th>
                  <th className="text-left px-4 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide hidden md:table-cell">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide hidden lg:table-cell">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="px-4 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {posts.map((post) => {
                  const catStyle = colorsFor(post.category);
                  return (
                    <tr key={post.id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-2">
                          {post.featured && <Star size={13} fill="#CBAA20" color="#CBAA20" className="mt-0.5 flex-shrink-0" />}
                          <div>
                            <p className="font-body text-sm font-medium text-gray-900 line-clamp-1">{post.title}</p>
                            <p className="font-body text-xs text-gray-400 mt-0.5 line-clamp-1">{post.excerpt}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <span className={`text-xs font-body px-2.5 py-1 rounded-full ${catStyle.bg} ${catStyle.text}`}>
                          {labelFor(post.category)}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-xs text-gray-400 font-body hidden lg:table-cell">
                        {formatDateShort(post.publishedAt ?? post.createdAt)}
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleTogglePublish(post)}
                          className={`text-xs font-body px-2.5 py-1 rounded-full font-medium transition-all ${
                            post.status === "PUBLISHED"
                              ? "bg-green-50 text-green-700 hover:bg-red-50 hover:text-red-600"
                              : post.status === "DRAFT"
                              ? "bg-amber-50 text-amber-700 hover:bg-green-50 hover:text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                          title={post.status === "PUBLISHED" ? "Click to unpublish" : "Click to publish"}
                        >
                          {post.status === "PUBLISHED" ? "● Published" : post.status === "DRAFT" ? "○ Draft" : "Archive"}
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-end gap-1">
                          {post.status === "PUBLISHED" && (
                            <Link
                              href={`/writings/${post.slug}`}
                              target="_blank"
                              className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                              title="View post"
                            >
                              <Eye size={14} />
                            </Link>
                          )}
                          <Link
                            href={`/admin/posts/${post.id}`}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-amber-600 hover:bg-amber-50 transition-all"
                            title="Edit post"
                          >
                            <Edit3 size={14} />
                          </Link>
                          <button
                            onClick={() => handleDelete(post.id, post.title)}
                            disabled={deleting === post.id}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all disabled:opacity-50"
                            title="Delete post"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
