"use client";

import Sidebar from "../components/sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { Add } from "@mui/icons-material";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

export default function CategoriesPage() {
  type Categories = {
    id: number;
    name: string;
    description: string;
  };
  type Pagination = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };

  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [categories, setCategories] = useState<Categories[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  // ✅ Ambil data awal
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

    const fetchAuthors = async () => {
      const token = localStorage.getItem("token");
      if (!token) return router.push("/login");

      try {
        setLoading(true);
        const res = await fetch(`http://backhct.finuz.com/api/categories?search=${encodeURIComponent(search)}&page=${page}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch categories");
        const json = await res.json();

        // simpan data category dan info pagination
        setCategories(json.data || []);
        setPagination(json.pagination || null);
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: "error",
          title: "Gagal memuat data",
          text: "Terjadi kesalahan saat mengambil data dari server.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAuthors();
  }, [search, page, router]);

  // ✅ Tambah category
  const handleAddCategories = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("http://backhct.finuz.com/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Error response:", errText);
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: "Gagal menambahkan category. Silakan periksa data Anda.",
        });
        return;
      }

      const json = await res.json();

      // ✅ Notifikasi sukses
      Swal.fire({
        icon: "success",
        title: "Category Ditambahkan",
        text: json.message || "Data category berhasil ditambahkan.",
        showConfirmButton: false,
        timer: 2000,
      });

      setCategories((prev) => [...prev, json.data]);
      if (e.currentTarget) e.currentTarget.reset();
      setShowModal(false);
    } catch (err) {
      console.error("Error:", err);
      Swal.fire({
        icon: "error",
        title: "Koneksi Error",
        text: "Tidak dapat terhubung ke server.",
      });
    }
  };

  // ✅ Hapus category
  const handleDelete = async (id: number) => {
    const token = localStorage.getItem("token");

    const confirm = await Swal.fire({
      title: "Yakin ingin menghapus?",
      text: "Data category akan dihapus secara permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await fetch(`http://backhct.finuz.com/api/categories/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to delete");

      setCategories((prev) => prev.filter((a) => a.id !== id));

      Swal.fire({
        icon: "success",
        title: "Dihapus!",
        text: "Data category telah dihapus.",
        showConfirmButton: false,
        timer: 2000,
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Gagal menghapus",
        text: "Terjadi kesalahan koneksi.",
      });
    }
  };

  // ✅ Ubah data (contoh popup sederhana)
  const handleEdit = async (category: Categories) => {
    const { value: formValues } = await Swal.fire({
      title: "Edit Category Data",
      html: `
    <div style="
      text-align:left;
      display:flex;
      flex-direction:column;
      gap:10px;
      padding:5px 2px;
    ">
    <div style="display:flex; flex-direction:column;">
      <label style="font-weight:600; margin-bottom:4px;">Nama</label>
      <input id="swal-name"
             class="swal2-input"
             style="width:100%; box-sizing:border-box; margin:0;"
             placeholder="Nama"
             value="${category.name || ""}" />
    </div>

    <div style="display:flex; flex-direction:column;">
      <label style="font-weight:600; margin-bottom:4px;">Deskripsi</label>
      <input id="swal-description"
             class="swal2-input"
             style="width:100%; box-sizing:border-box; margin:0;"
             placeholder="Deskripsi"
             value="${category.description || ""}" />
    </div>
  </div>
`,

      focusConfirm: false,
      confirmButtonText: "Simpan",
      cancelButtonText: "Batal",
      showCancelButton: true,
      preConfirm: () => {
        const name = (document.getElementById("swal-name") as HTMLInputElement)?.value;
        const description = (document.getElementById("swal-description") as HTMLInputElement)?.value;

        if (!name || !description) {
          Swal.showValidationMessage("Nama dan deskripsi wajib diisi!");
          return false;
        }

        return { name, description };
      },
    });

    if (!formValues) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://backhct.finuz.com/api/categories/${category.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formValues),
      });

      if (!res.ok) throw new Error("Gagal memperbarui data");

      const updated = await res.json();
      setCategories((prev) => prev.map((a) => (a.id === category.id ? { ...a, ...updated.data } : a)));

      // Update tampilan lokal tanpa reload
      setCategories((prev) => prev.map((a) => (a.id === category.id ? { ...a, ...formValues } : a)));

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Data category berhasil diperbarui.",
        showConfirmButton: false,
        timer: 2000,
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Terjadi kesalahan saat menyimpan perubahan.",
      });
    }
  };

  const filteredCategories = categories.filter((category) => category.name.toLowerCase().includes(search.toLowerCase()) || category.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-zinc-300">
      <Sidebar />

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-biru mb-2">Welcome back, User!</h1>
          <p className="text-2xl font-semibold text-biru">Categories Management</p>
        </div>

        <div className="bg-gray-200 rounded-xl shadow-md overflow-hidden">
          {/* Header Table */}
          <div className="p-5 border-b border-gray-200">
            <div className="p-5 bg-white flex items-center justify-between rounded-lg shadow-md">
              <div className="flex items-center gap-3 w-full">
                <input
                  type="text"
                  placeholder="Cari Category..."
                  value={search}
                  onChange={(e) => {
                    setPage(1); // reset ke halaman 1 tiap kali search berubah
                    setSearch(e.target.value);
                  }}
                  className="border border-gray-400 rounded-md p-2 text-black w-64 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <button onClick={() => setShowModal(true)} className="flex items-center justify-center gap-2 px-6 py-2 bg-blue-900 text-white font-semibold text-xs rounded-xl cursor-pointer hover:bg-blue-800 transition shadow-md">
                  <Add sx={{ fontSize: 16 }} />
                  <span>Add News</span>
                </button>
              </div>
            </div>
          </div>

          {/* ✅ Modal Pop-Up */}
          {showModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50" onClick={() => setShowModal(false)}>
              <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Category</h2>
                <form onSubmit={handleAddCategories} className="space-y-4">
                  <div>
                    <label className="block text-sm text-left font-medium text-gray-700 mb-1">Name</label>
                    <input name="name" type="text" className="w-full border border-gray-300 text-black rounded-md p-2 focus:ring-2 focus:ring-blue-400" placeholder="Enter category name" required />
                  </div>

                  <div>
                    <label className="block text-sm text-left font-medium text-gray-700 mb-1">Description</label>
                    <input name="description" type="text" className="w-full border border-gray-300 text-black rounded-md p-2 focus:ring-2 focus:ring-blue-400" placeholder="Enter description" required />
                  </div>
                  <div className="flex justify-end gap-3 pt-4">
                    <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 cursor-pointer text-gray-800 rounded-md hover:bg-gray-400 transition">
                      Cancel
                    </button>
                    <button type="submit" className="px-4 py-2 bg-blue-900 text-white rounded-md cursor-pointer hover:bg-blue-800 transition">
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* ✅ Table */}
          <div className="overflow-x-auto mb-10">
            <div className="p-5 border-b border-gray-200">
              {loading ? (
                <p className="text-center text-gray-500">Loading categories...</p>
              ) : categories.length === 0 ? (
                <p className="text-center text-gray-500">No categories found.</p>
              ) : (
                <table className="border-separate border-spacing-0 w-full shadow-lg rounded-lg">
                  <thead>
                    <tr className="bg-linear-to-r from-golden to-dark-chocolate text-white">
                      <th className="px-6 py-4 text-left text-sm font-semibold rounded-tl-lg">No</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Description</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold rounded-tr-lg">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCategories.map((category, i) => (
                      <tr key={category.id || i} className={`${i % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                        <td className="px-6 py-4 text-sm text-gray-700 rounded-bl-lg">{i + 1}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{category.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{category.description}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-3">
                            <button onClick={() => handleEdit(category)} className="text-green-600 hover:text-green-800 cursor-pointer">
                              <PencilSquareIcon className="w-5 h-5" />
                            </button>

                            <button onClick={() => handleDelete(category.id)} className="text-red-600 hover:text-red-800 cursor-pointer">
                              <TrashIcon className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {pagination && pagination.last_page > 1 && (
                <div className="flex justify-center items-center gap-3 mt-4">
                  <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50">
                    Prev
                  </button>

                  <span className="text-sm text-gray-700">
                    Halaman {pagination.current_page} dari {pagination.last_page}
                  </span>

                  <button onClick={() => setPage(page + 1)} disabled={page === pagination.last_page} className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50">
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
