"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PenSquare, FileText, Eye, Trash2, Plus, LogOut,
  BookOpen, Star, Edit3, Home, Search, ChevronLeft, ChevronRight
} from "lucide-react";
import { formatDateShort } from "@/lib/utils";
import { CATEGORIES, labelFor, colorsFor } from "@/lib/categories";
import type { Post } from "@/types";

type TabFilter = "ALL" | "PUBLISHED" | "DRAFT" | "ARCHIVED";

const PAGE_SIZE = 50;

interface Counts {
  ALL: number;
  PUBLISHED: number;
  DRAFT: number;
  ARCHIVED: number;
  featured: number;
}
const EMPTY_COUNTS: Counts = { ALL: 0, PUBLISHED: 0, DRAFT: 0, ARCHIVED: 0, featured: 0 };

export default function AdminDashboard() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [counts, setCounts] = useState<Counts>(EMPTY_COUNTS);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [filter, setFilter] = useState<TabFilter>("ALL");
  const [category, setCategory] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [deleting, setDeleting] = useState<string | null>(null);

  // Debounce the search box so we don't query on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    let ignore = false;
    const params = new URLSearchParams({ admin: "true", pageSize: String(PAGE_SIZE), page: String(page) });
    if (filter !== "ALL") params.set("status", filter);
    if (category) params.set("category", category);
    if (search) params.set("q", search);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetch(`/api/posts?${params}`)
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        // Deleting the last row of a page: step back instead of showing an empty page.
        if ((data.posts ?? []).length === 0 && page > 1) {
          setPage(page - 1);
          return;
        }
        setPosts(data.posts ?? []);
        setTotal(data.total ?? 0);
        setTotalPages(Math.max(1, data.totalPages ?? 1));
        setCounts(data.counts ?? EMPTY_COUNTS);
        setLoadError(false);
        setLoading(false);
      })
      .catch(() => {
        if (ignore) return;
        setLoadError(true);
        setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [filter, category, search, page, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    reload();
    setDeleting(null);
  };

  const handleTogglePublish = async (post: Post) => {
    const newStatus = post.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    await fetch(`/api/posts/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    reload();
  };

  const stats = {
    total: counts.ALL,
    published: counts.PUBLISHED,
    drafts: counts.DRAFT,
    featured: counts.featured,
  };

  const tabs: { key: TabFilter; label: string; count: number }[] = [
    { key: "ALL", label: "All Posts", count: counts.ALL },
    { key: "PUBLISHED", label: "Published", count: counts.PUBLISHED },
    { key: "DRAFT", label: "Drafts", count: counts.DRAFT },
    { key: "ARCHIVED", label: "Archived", count: counts.ARCHIVED },
  ];

  const hasFilters = filter !== "ALL" || category !== "" || search !== "";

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

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-6">
        <div className="flex gap-1 bg-white rounded-lg border border-gray-200 p-1 w-fit max-w-full overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setFilter(tab.key);
                setPage(1);
              }}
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

          <div className="flex flex-1 flex-col sm:flex-row gap-3 lg:justify-end">
            <div className="relative sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search title or excerpt"
                aria-label="Search posts"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 bg-white text-sm font-body text-gray-900 focus:outline-none focus:border-[#8B7500]"
              />
            </div>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by category"
              className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm font-body text-gray-700 focus:outline-none focus:border-[#8B7500]"
            >
              <option value="">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Posts Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="py-20 text-center text-gray-400 font-body text-sm">Loading...</div>
          ) : posts.length === 0 ? (
            <div className="py-20 text-center">
              <BookOpen size={32} className="mx-auto text-gray-300 mb-3" />
              {loadError ? (
                <>
                  <p className="font-body text-gray-500 text-sm">Couldn&apos;t load posts.</p>
                  <button onClick={reload} className="mt-3 text-sm font-body text-[#8B7500] hover:underline">
                    Try again
                  </button>
                </>
              ) : hasFilters ? (
                <>
                  <p className="font-body text-gray-500 text-sm">No posts match these filters.</p>
                  <button
                    onClick={() => {
                      setFilter("ALL");
                      setCategory("");
                      setSearchInput("");
                      setSearch("");
                      setPage(1);
                    }}
                    className="mt-3 text-sm font-body text-[#8B7500] hover:underline"
                  >
                    Clear filters
                  </button>
                </>
              ) : (
                <>
                  <p className="font-body text-gray-500 text-sm">No posts yet.</p>
                  <Link href="/admin/posts/new" className="inline-block mt-3 text-sm font-body text-[#8B7500] hover:underline">
                    Create your first post →
                  </Link>
                </>
              )}
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide">Title</th>
                  <th className="text-left px-4 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide hidden md:table-cell">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-body font-medium text-gray-500 uppercase tracking-wide hidden lg:table-cell">Updated</th>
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
                        {formatDateShort(post.updatedAt)}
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

        {total > 0 && (
          <div className="flex items-center justify-between mt-4 text-xs font-body text-gray-500">
            <span>
              {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)} of {total}
            </span>
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page <= 1 || loading}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white"
                >
                  <ChevronLeft size={13} /> Prev
                </button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page >= totalPages || loading}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:hover:bg-white"
                >
                  Next <ChevronRight size={13} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
