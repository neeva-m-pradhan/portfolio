"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Save, Eye, ArrowLeft, X, Plus, Star, Upload, Loader2 } from "lucide-react";
import { createSlug, categoryLabels } from "@/lib/utils";
import type { Post, PostFormData, Category, PostStatus } from "@/types";

interface PostFormProps {
  initialData?: Post;
  mode: "create" | "edit";
}

const categories: Category[] = ["WRITING", "MINDFULNESS", "CULTURE", "LEADERSHIP", "PHILANTHROPY", "PERSONAL"];

export default function PostForm({ initialData, mode }: PostFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<PostFormData>({
    title: initialData?.title ?? "",
    excerpt: initialData?.excerpt ?? "",
    content: initialData?.content ?? "",
    coverImage: initialData?.coverImage ?? "",
    videoUrl: initialData?.videoUrl ?? "",
    externalLink: initialData?.externalLink ?? "",
    externalLinkLabel: initialData?.externalLinkLabel ?? "",
    category: (initialData?.category as Category) ?? "WRITING",
    status: (initialData?.status as PostStatus) ?? "DRAFT",
    featured: initialData?.featured ?? false,
    tags: initialData ? (() => { try { return JSON.parse(initialData.tags); } catch { return []; } })() : [],
  });

  const update = (key: keyof PostFormData, value: unknown) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !form.tags.includes(tag)) {
      update("tags", [...form.tags, tag]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => update("tags", form.tags.filter((t) => t !== tag));

  const handleSave = async (statusOverride?: PostStatus) => {
    if (!form.title.trim() || !form.excerpt.trim() || !form.content.trim()) {
      setMessage({ type: "error", text: "Title, excerpt, and content are required." });
      return;
    }

    setSaving(true);
    setMessage(null);

    const payload = { ...form, status: statusOverride ?? form.status };

    try {
      const url = mode === "edit" && initialData ? `/api/posts/${initialData.id}` : "/api/posts";
      const method = mode === "edit" ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Save failed.");

      setMessage({ type: "success", text: mode === "edit" ? "Post updated!" : "Post created!" });

      if (mode === "create") {
        setTimeout(() => router.push("/admin"), 1000);
      } else {
        if (statusOverride) update("status", statusOverride);
      }
    } catch (err: unknown) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Something went wrong." });
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed.");
      update("coverImage", data.url);
    } catch (err: unknown) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Upload failed." });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const slugPreview = createSlug(form.title);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/admin")}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 font-body px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft size={13} /> Dashboard
            </button>
            <div className="w-px h-5 bg-gray-200" />
            <h1 className="font-heading text-base font-semibold text-gray-900">
              {mode === "create" ? "New Post" : "Edit Post"}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {message && (
              <span className={`text-xs font-body px-3 py-1 rounded-full ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                {message.text}
              </span>
            )}

            <button
              onClick={() => handleSave("DRAFT")}
              disabled={saving}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-body font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              Save Draft
            </button>

            {initialData?.status === "PUBLISHED" && (
              <a
                href={`/writings/${initialData.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-body font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                <Eye size={13} /> Preview
              </a>
            )}

            <button
              onClick={() => handleSave("PUBLISHED")}
              disabled={saving}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-body font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ background: "linear-gradient(135deg, #8B7500, #CBAA20)" }}
            >
              <Save size={13} />
              {saving ? "Saving..." : form.status === "PUBLISHED" ? "Update" : "Publish"}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-5">
            {/* Title */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <input
                type="text"
                placeholder="Post title..."
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                className="w-full px-6 py-5 font-heading text-2xl text-gray-900 placeholder-gray-300 focus:outline-none border-b border-gray-100"
              />
              {form.title && (
                <div className="px-6 py-2 text-xs text-gray-400 font-body font-mono">
                  /writings/<span className="text-gray-600">{slugPreview}</span>
                </div>
              )}
            </div>

            {/* Excerpt */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <label className="block text-xs font-body font-medium text-gray-500 mb-2 uppercase tracking-wide">
                Excerpt / Summary *
              </label>
              <textarea
                rows={3}
                placeholder="A compelling summary shown in post listings..."
                value={form.excerpt}
                onChange={(e) => update("excerpt", e.target.value)}
                className="w-full text-sm font-body text-gray-800 placeholder-gray-300 focus:outline-none resize-none"
              />
            </div>

            {/* Content Editor */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
                <span className="text-xs font-body font-medium text-gray-500 uppercase tracking-wide">Content</span>
                <span className="text-xs text-gray-400 font-body">(HTML supported)</span>
              </div>

              {/* Simple Toolbar Hint */}
              <div className="px-5 py-2 bg-gray-50 border-b border-gray-100 flex flex-wrap gap-3 text-xs text-gray-400 font-body font-mono">
                {["<h2>", "<p>", "<strong>", "<em>", "<blockquote>", "<ul><li>"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      const closing = tag.startsWith("<ul") ? "</li></ul>" : tag.replace("<", "</");
                      update("content", form.content + `\n${tag}Text here${closing}`);
                    }}
                    className="hover:text-gray-700 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <textarea
                rows={20}
                placeholder="Write your content here. HTML tags are supported for rich formatting..."
                value={form.content}
                onChange={(e) => update("content", e.target.value)}
                className="w-full px-6 py-5 text-sm font-body text-gray-800 placeholder-gray-300 focus:outline-none resize-none leading-relaxed font-mono"
              />

              {form.content && (
                <div className="px-5 py-2 border-t border-gray-100 text-xs text-gray-400 font-body">
                  {form.content.replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean).length} words ·{" "}
                  ~{Math.max(1, Math.ceil(form.content.replace(/<[^>]+>/g, "").split(/\s+/).length / 200))} min read
                </div>
              )}
            </div>

            {/* Live Preview */}
            {form.content && (
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
                  <Eye size={14} className="text-gray-400" />
                  <span className="text-xs font-body font-medium text-gray-500 uppercase tracking-wide">Content Preview</span>
                </div>
                <div
                  className="prose-content px-6 py-5 text-sm leading-relaxed max-h-80 overflow-y-auto"
                  dangerouslySetInnerHTML={{ __html: form.content }}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Publish Settings */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-body font-semibold text-gray-800 text-sm mb-4">Publish Settings</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-body font-medium text-gray-500 mb-1.5">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => update("status", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-body text-gray-800 bg-gray-50 focus:outline-none focus:border-[#8B7500]"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>

                <div className="flex items-center justify-between py-2 border-t border-gray-100">
                  <div>
                    <p className="text-sm font-body font-medium text-gray-700">Featured Post</p>
                    <p className="text-xs text-gray-400 font-body">Highlighted on writings page</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => update("featured", !form.featured)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body font-medium transition-all ${
                      form.featured
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-gray-50 text-gray-500 border border-gray-200"
                    }`}
                  >
                    <Star size={12} fill={form.featured ? "#D97706" : "none"} />
                    {form.featured ? "Featured" : "Not Featured"}
                  </button>
                </div>
              </div>
            </div>

            {/* Category */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-body font-semibold text-gray-800 text-sm mb-4">Category</h3>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => update("category", cat)}
                    className={`px-3 py-2 rounded-lg text-xs font-body font-medium transition-all text-left ${
                      form.category === cat
                        ? "bg-gray-900 text-white"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {categoryLabels[cat]}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-body font-semibold text-gray-800 text-sm mb-4">Tags</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="Add a tag..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-body text-gray-800 focus:outline-none focus:border-[#8B7500] bg-gray-50"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <Plus size={14} className="text-gray-600" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {form.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 text-xs font-body px-2.5 py-1 rounded-full bg-gray-100 text-gray-700"
                  >
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-500 transition-colors">
                      <X size={10} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Cover Image */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-body font-semibold text-gray-800 text-sm mb-4">Cover Image</h3>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-dashed border-gray-300 text-sm font-body text-gray-600 hover:border-[#8B7500] hover:text-[#8B7500] transition-colors disabled:opacity-50 mb-3"
              >
                {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                {uploading ? "Uploading..." : "Upload from device"}
              </button>
              <div className="relative">
                <input
                  type="url"
                  placeholder="Or paste image URL..."
                  value={form.coverImage ?? ""}
                  onChange={(e) => update("coverImage", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-body text-gray-800 focus:outline-none focus:border-[#8B7500] bg-gray-50"
                />
              </div>
              {form.coverImage && (
                <div className="mt-3 relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.coverImage}
                    alt="Cover preview"
                    className="w-full h-32 object-cover rounded-lg"
                    onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
                  />
                  <button
                    type="button"
                    onClick={() => update("coverImage", "")}
                    className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/80 hover:bg-white text-gray-600 shadow-sm"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
            </div>

            {/* Video & External Link */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-body font-semibold text-gray-800 text-sm mb-1">YouTube Video</h3>
              <p className="text-xs text-gray-400 font-body mb-3">Embedded at the top of the post, lazy-loaded.</p>
              <input
                type="url"
                placeholder="https://youtube.com/watch?v=..."
                value={form.videoUrl ?? ""}
                onChange={(e) => update("videoUrl", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-body text-gray-800 focus:outline-none focus:border-[#8B7500] bg-gray-50 mb-4"
              />

              <h3 className="font-body font-semibold text-gray-800 text-sm mb-1">Go-To Link</h3>
              <p className="text-xs text-gray-400 font-body mb-3">
                For a full-length video or external resource, shown as a button below the post.
              </p>
              <input
                type="url"
                placeholder="https://..."
                value={form.externalLink ?? ""}
                onChange={(e) => update("externalLink", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-body text-gray-800 focus:outline-none focus:border-[#8B7500] bg-gray-50 mb-2"
              />
              <input
                type="text"
                placeholder="Button label (e.g. Watch Full Video)"
                value={form.externalLinkLabel ?? ""}
                onChange={(e) => update("externalLinkLabel", e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-body text-gray-800 focus:outline-none focus:border-[#8B7500] bg-gray-50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
