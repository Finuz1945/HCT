"use client";

import Sidebar from "./components/sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Add } from "@mui/icons-material";

import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

/* ================= TYPES ================= */
type News = {
  id: number;
  title: string;
  slug?: string;
  category?: { id: number; name: string };
  category_id?: number;
  categories?: Array<{ id: number; name: string }>; // From pivot table relationship
  author?: { id: number; name: string };
  author_id?: number;
  published_at: string | null;
  created_at?: string;
  status?: string;
  content?: string;
  thumbnail?: string;
  excerpt?: string;
  tags?: Array<{ id: number; name: string }>;
};

type Category = {
  id: number;
  name: string;
};

/* ================= PAGE ================= */
export default function AuthorPage() {
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const [news, setNews] = useState<News[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  /* ===== MODAL STATE ===== */
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [selectedNews, setSelectedNews] = useState<News | null>(null);

  const [form, setForm] = useState({
    title: "",
    content: "",
    category_ids: [] as number[], // Array of category IDs for multiple categories
    status: "draft",
    thumbnail: null as File | null,
    excerpt: "",
    tags: [] as string[],
    tagInput: "",
  });

  /* ================= FORM RESET ================= */
  const resetForm = () => {
    setForm({
      title: "",
      content: "",
      category_ids: [],
      status: "draft",
      thumbnail: null,
      excerpt: "",
      tags: [],
      tagInput: "",
    });
    editor?.commands.setContent("");
  };

  /* ================= TIPTAP ================= */
  const editor = useEditor({
    extensions: [StarterKit],
    content: form.content,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setForm((f) => ({ ...f, content: editor.getHTML() }));
    },
  });

  /* ================= FETCH CATEGORIES ================= */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("token");
        const baseUrl = apiUrl || "http://localhost";
        const url = `${baseUrl}/api/categories`;

        console.log("Fetching from:", url);

        const res = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        });

        if (!res.ok) {
          throw new Error(`API Error: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        setCategories(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        Swal.fire("Warning", "Gagal memuat kategori. Cek koneksi atau API server.", "warning");
      }
    };

    fetchCategories();
  }, [apiUrl]);

  /* ================= FETCH NEWS ================= */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchNews = async () => {
      try {
        setLoading(true);

        // Use /api/news-all untuk fetch ALL news (draft + published)
        const url = `${apiUrl}/api/news-all`;
        console.log("📰 Fetching news from:", url);

        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          const errorData = await res.text();
          console.error(`❌ API Error ${res.status}:`, errorData);
          throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
        }

        const json = await res.json();
        console.log("✅ News data received:", json);

        // Handle both wrapped and direct array responses
        let data = json;
        if (json.data && Array.isArray(json.data)) {
          data = json.data;
        } else if (!Array.isArray(json)) {
          data = [];
        }

        setNews(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("❌ Error fetching news:", error);
        Swal.fire("Error", `Gagal memuat data news: ${error instanceof Error ? error.message : "Unknown error"}`, "error");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [router, apiUrl]);

  /* ================= DELETE ================= */
  const handleDelete = async (id: number) => {
    const token = localStorage.getItem("token");

    const confirm = await Swal.fire({
      title: "Delete this news?",
      text: "Data akan dihapus permanen",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    });

    if (!confirm.isConfirmed) return;

    await fetch(`${apiUrl}/api/news/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setNews((prev) => prev.filter((n) => n.id !== id));
    Swal.fire("Deleted!", "News berhasil dihapus", "success");
  };

  /* ================= FILTER ================= */
  const filteredNews = news.filter((item) => {
    const searchLower = search.toLowerCase();

    // Search in title
    const titleMatch = item.title.toLowerCase().includes(searchLower);

    // Search in author name
    const authorMatch = item.author?.name.toLowerCase().includes(searchLower);

    // Search in categories
    const categoryMatch = item.categories?.some((cat) => cat.name.toLowerCase().includes(searchLower)) || item.category?.name.toLowerCase().includes(searchLower);

    // Search in tags
    const tagMatch = item.tags?.some((tag) => tag.name.toLowerCase().includes(searchLower));

    return titleMatch || authorMatch || categoryMatch || tagMatch;
  });

  const openEditModal = (n: News) => {
    setMode("edit");
    setSelectedNews(n);

    // Get category IDs from categories relationship array or single category_id (backward compat)
    const categoryIds = n.categories ? n.categories.map((c) => c.id) : n.category_id ? [n.category_id] : [];

    setForm({
      title: n.title,
      content: n.content ?? "",
      category_ids: categoryIds,
      status: n.status || "draft",
      thumbnail: null,
      excerpt: "",
      tags: (n.tags || []).map((t) => t.name),
      tagInput: "",
    });
    editor?.commands.setContent(n.content ?? "");
    setShowModal(true);
  };

  /* ================= CATEGORY HANDLERS ================= */
  const toggleCategory = (catId: number) => {
    setForm((f) => ({
      ...f,
      category_ids: f.category_ids.includes(catId)
        ? f.category_ids.filter((id) => id !== catId) // Remove if exists
        : [...f.category_ids, catId], // Add if doesn't exist
    }));
  };

  /* ================= TAG HANDLERS ================= */
  const addTag = () => {
    if (form.tagInput.trim() && !form.tags.includes(form.tagInput.trim())) {
      setForm((f) => ({
        ...f,
        tags: [...f.tags, f.tagInput.trim()],
        tagInput: "",
      }));
    }
  };

  const removeTag = (index: number) => {
    setForm((f) => ({
      ...f,
      tags: f.tags.filter((_, i) => i !== index),
    }));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async () => {
    const token = localStorage.getItem("token");

    if (!form.title.trim() || !form.content.trim() || form.category_ids.length === 0) {
      Swal.fire("Error", "Title, content, dan minimal 1 category harus diisi", "error");
      return;
    }

    const url = mode === "create" ? `${apiUrl}/api/news` : `${apiUrl}/api/news/${selectedNews?.id}`;

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("content", form.content);

    // Append all selected categories as category_ids[]
    console.log("🔵 Sending categories:", form.category_ids);
    form.category_ids.forEach((catId) => {
      console.log(`  📍 Adding category_ids[]: ${catId}`);
      formData.append("category_ids[]", String(catId));
    });

    // Send as JSON instead of FormData for category_ids
    const jsonCategoryIds = JSON.stringify(form.category_ids);
    console.log("🔵 JSON category_ids:", jsonCategoryIds);
    formData.append("category_ids_json", jsonCategoryIds);

    // Append semua tags
    form.tags.forEach((tag) => {
      formData.append("tags[]", tag);
    });

    formData.append("status", form.status);
    if (form.thumbnail) {
      // Rename thumbnail with date format: YYYY-MM-DD-HHmmss.webp
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10); // YYYY-MM-DD
      const timeStr = `${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`; // HHmmss
      const filename = `${dateStr}-${timeStr}.webp`;

      // Create new File with renamed name
      const renamedFile = new File([form.thumbnail], filename, { type: "image/webp" });
      formData.append("thumbnail", renamedFile);
      formData.append("thumbnail_filename", filename); // Send filename to backend
    }
    if (mode === "edit") formData.append("_method", "PUT");

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const json = await res.json();
      console.log("🔵 Response dari API:", json);

      if (!res.ok) {
        console.error("❌ API Error:", json);
        throw new Error(json.message || "Failed to save");
      }

      Swal.fire("Success", "News berhasil disimpan", "success");
      setShowModal(false);

      // Refresh news list - fetch ALL news (draft + published) for management
      const newsRes = await fetch(`${apiUrl}/api/news-all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const newsJson = await newsRes.json();
      setNews(Array.isArray(newsJson) ? newsJson : newsJson.data || []);
    } catch (error) {
      console.error("❌ Error:", error);
      Swal.fire("Error", `Gagal menyimpan news: ${error instanceof Error ? error.message : "Unknown error"}`, "error");
    }
  };

  /* ================= RENDER ================= */
  return (
    <div className="flex min-h-screen bg-zinc-300">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-biru mb-2">Welcome back!</h1>
          <p className="text-2xl font-semibold text-biru">News Management</p>
        </div>

        <div className="bg-gray-200 rounded-xl shadow-md overflow-hidden">
          {/* TOOLBAR */}
          <div className="p-5 border-b border-gray-200">
            <div className="p-5 bg-white flex items-center justify-between rounded-lg shadow-md text-gray-700">
              <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="border border-gray-400 rounded-md p-2 text-black w-64" />

              <button
                onClick={() => {
                  setMode("create");
                  resetForm();
                  setShowModal(true);
                }}
                className="flex items-center justify-center gap-2 px-6 py-2 bg-blue-900 text-white font-semibold text-xs rounded-xl cursor-pointer hover:bg-blue-800 transition shadow-md"
              >
                <Add sx={{ fontSize: 16 }} />
                <span>Add News</span>
              </button>
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto p-5 mb-10">
            {loading ? (
              <p className="text-center text-gray-500 mx-auto">Loading news...</p>
            ) : news.length === 0 ? (
              <p className="text-center text-gray-500 mx-auto">No news found.</p>
            ) : (
              <table className="w-full bg-white rounded-lg shadow-lg">
                <thead className="bg-linear-to-r from-golden to-dark-chocolate text-white text-sm">
                  <tr>
                    <th className="p-3 text-left rounded-tl-lg">No</th>
                    <th className="p-3 text-left">Title</th>
                    <th className="p-3 text-left">Author</th>
                    <th className="p-3 text-left">Category</th>
                    <th className="p-3 text-left">Tags</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Published</th>
                    <th className="p-3 text-center rounded-tr-lg">Action</th>
                  </tr>
                </thead>

                <tbody className="text-black">
                  {filteredNews.map((item, index) => (
                    <tr key={item.id} className=" text-sm hover:bg-gray-50 transition">
                      <td className="p-3 rounded-bl-lg">{index + 1}</td>
                      <td className="p-3 font-medium max-w-xs truncate" title={item.title}>
                        {item.title}
                      </td>
                      <td className="p-3">{item.author?.name || "-"}</td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {item.categories && item.categories.length > 0 ? (
                            // Show ALL categories dari relationship
                            <>
                              {item.categories.slice(0, 2).map((cat) => (
                                <span key={cat.id} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                                  {cat.name}
                                </span>
                              ))}
                              {item.categories.length > 2 && <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded font-semibold">+{item.categories.length - 2}</span>}
                            </>
                          ) : item.category ? (
                            // Fallback to single category untuk backward compatibility
                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">{item.category.name}</span>
                          ) : (
                            <span className="text-gray-400 text-xs">-</span>
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {item.tags && item.tags.length > 0 ? (
                            item.tags.slice(0, 2).map((tag) => (
                              <span key={tag.id} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                                {tag.name}
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-400 text-xs">-</span>
                          )}
                          {item.tags && item.tags.length > 2 && <span className="text-gray-500 text-xs">+{item.tags.length - 2}</span>}
                        </div>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded text-white text-xs font-semibold ${item.status === "published" ? "bg-green-600" : "bg-yellow-600"}`}>{item.status || "draft"}</span>
                      </td>
                      <td className="p-3 text-xs">{item.published_at ? new Date(item.published_at).toLocaleDateString("id-ID") : "-"}</td>
                      <td className="p-3 flex justify-center gap-3">
                        <button onClick={() => openEditModal(item)} title="Edit">
                          <PencilSquareIcon className="w-5 h-5 text-green-600 hover:text-green-800 transition cursor-pointer" />
                        </button>
                        <button onClick={() => handleDelete(item.id)} title="Delete">
                          <TrashIcon className="w-5 h-5 text-red-600 hover:text-red-800 transition cursor-pointer" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-4xl rounded-xl p-8 shadow-2xl max-h-[95vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">{mode === "create" ? "Create Article" : "Edit Article"}</h2>

            <div className="space-y-5">
              {/* Article Title */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Article Title</label>
                <input
                  className="w-full border-2 border-gray-300 rounded-lg p-3 text-black focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="Enter article title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              {/* Categories - Multiple Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Categories (Select 1 or more)</label>
                {categories.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {categories.map((cat) => (
                      <div key={cat.id} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`cat-${cat.id}`}
                          checked={form.category_ids.includes(cat.id)}
                          onChange={() => toggleCategory(cat.id)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        />
                        <label htmlFor={`cat-${cat.id}`} className="ml-2 text-sm font-medium text-gray-700 cursor-pointer">
                          {cat.name}
                        </label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No categories available</p>
                )}

                {/* Display selected categories as badges */}
                {form.category_ids.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {form.category_ids.map((catId) => {
                      const cat = categories.find((c) => c.id === catId);
                      return (
                        <span key={catId} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full flex items-center gap-2">
                          {cat?.name}
                          <button type="button" onClick={() => toggleCategory(catId)} className="text-blue-600 hover:text-blue-800 font-bold">
                            ×
                          </button>
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Article Contents */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Article Contents</label>
                <textarea
                  className="w-full border-2 border-gray-300 rounded-lg p-3 text-black focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-mono text-sm"
                  placeholder="Enter article content (HTML or plain text)"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={10}
                />
                <p className="text-xs text-gray-500 mt-1">💡 Anda bisa menulis HTML atau plain text</p>
              </div>

              {/* Article Thumbnail */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Article Thumbnail</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="thumbnail-input"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setForm({ ...form, thumbnail: file });
                      }
                    }}
                  />
                  <label htmlFor="thumbnail-input" className="cursor-pointer block">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                      <path d="M28 8H12a4 4 0 00-4 4v20a4 4 0 004 4h24a4 4 0 004-4V20m-8-8l-3.172-3.172a2 2 0 00-2.828 0L28 16m0 0l-3.172-3.172a2 2 0 00-2.828 0L8 28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p className="mt-2 text-sm text-gray-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500">PNG, GIF, WEBP up to 10MB</p>
                  </label>
                  {form.thumbnail && <p className="text-sm text-green-600 mt-2">✓ {form.thumbnail.name}</p>}
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tags</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    placeholder="Enter tag"
                    value={form.tagInput}
                    onChange={(e) => setForm({ ...form, tagInput: e.target.value })}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    className="flex-1 border-2 border-gray-300 rounded-lg p-3 text-black focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  <button type="button" onClick={addTag} className="px-4 py-3 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 font-semibold transition">
                    ADD
                  </button>
                </div>
                {form.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {form.tags.map((tag, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full flex items-center gap-2">
                        {tag}
                        <button type="button" onClick={() => removeTag(index)} className="text-blue-600 hover:text-blue-800 font-bold cursor-pointer">
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Excerpt / Meta Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Meta Deskripsi SEO</label>
                <textarea
                  className="w-full border-2 border-gray-300 rounded-lg p-3 text-black focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-mono text-sm"
                  placeholder="Brief description for SEO (150-160 characters recommended)"
                  value={form.excerpt}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  rows={3}
                  maxLength={160}
                />
                <p className="text-xs text-gray-500 mt-1">{form.excerpt.length}/160 characters</p>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input type="radio" name="status" value="draft" checked={form.status === "draft"} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mr-2" />
                    <span className="text-sm text-gray-700">Draft</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="status" value="published" checked={form.status === "published"} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mr-2" />
                    <span className="text-sm text-gray-700">Published</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg cursor-pointer hover:bg-gray-300 font-semibold transition"
              >
                Cancel
              </button>

              <button onClick={handleSubmit} className="px-6 py-2 bg-blue-900 text-white rounded-lg cursor-pointer hover:bg-blue-800 font-semibold transition">
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
