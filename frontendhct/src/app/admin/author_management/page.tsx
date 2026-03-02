"use client";

import Sidebar from "../components/sidebar";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import Swal from "sweetalert2";

export default function AdminAuthorPage() {
  type Author = {
    id: number;
    name: string;
    username: string;
    email: string;
    role: string;
  };
  type Pagination = {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };

  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [authors, setAuthors] = useState<Author[]>([]);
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
        const res = await fetch(`http://backhct.finuz.com/api/authors?search=${encodeURIComponent(search)}&page=${page}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch authors");

        const json = await res.json();

        // simpan data author dan info pagination
        setAuthors(json.data || []);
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

  // ✅ Tambah author
  const handleAddAuthor = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // ✅ Validasi password sebelum kirim ke server
    if (!data.password || data.password.toString().length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Password Terlalu Pendek",
        text: "Password harus memiliki minimal 6 karakter.",
      });
      return; // hentikan eksekusi sebelum fetch
    }

    try {
      const res = await fetch("http://backhct.finuz.com/api/authors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: data.name,
          username: data.username,
          email: data.email,
          password: data.password,
          role: data.role,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Error response:", errText);
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: "Gagal menambahkan author. Silakan periksa data Anda.",
        });
        return;
      }

      const json = await res.json();

      // ✅ Notifikasi sukses
      Swal.fire({
        icon: "success",
        title: "Author Ditambahkan",
        text: json.message || "Data author berhasil ditambahkan.",
        showConfirmButton: false,
        timer: 2000,
      });

      setAuthors((prev) => [...prev, json.data]);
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

  // ✅ Hapus author
  const handleDelete = async (id: number) => {
    const token = localStorage.getItem("token");

    const confirm = await Swal.fire({
      title: "Yakin ingin menghapus?",
      text: "Data author akan dihapus secara permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await fetch(`http://backhct.finuz.com/api/authors/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to delete");

      setAuthors((prev) => prev.filter((a) => a.id !== id));

      Swal.fire({
        icon: "success",
        title: "Dihapus!",
        text: "Data author telah dihapus.",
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
  const handleEdit = async (author: Author) => {
    const { value: formValues } = await Swal.fire({
      title: "Edit Author Data",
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
             value="${author.name || ""}" />
    </div>

    <div style="display:flex; flex-direction:column;">
      <label style="font-weight:600; margin-bottom:4px;">Username</label>
      <input id="swal-username"
             class="swal2-input"
             style="width:100%; box-sizing:border-box; margin:0;"
             placeholder="Username"
             value="${author.username || ""}" />
    </div>

    <div style="display:flex; flex-direction:column;">
      <label style="font-weight:600; margin-bottom:4px;">Email</label>
      <input id="swal-email"
             type="email"
             class="swal2-input"
             style="width:100%; box-sizing:border-box; margin:0;"
             placeholder="Email"
             value="${author.email || ""}" />
    </div>

    <div style="display:flex; flex-direction:column;">
      <label style="font-weight:600; margin-bottom:4px;">Password (Opsional)</label>
      <input id="swal-password"
             type="password"
             class="swal2-input"
             style="width:100%; box-sizing:border-box; margin:0;"
             placeholder="Password baru" />
    </div>
  </div>
`,

      focusConfirm: false,
      confirmButtonText: "Simpan",
      cancelButtonText: "Batal",
      showCancelButton: true,
      preConfirm: () => {
        const name = (document.getElementById("swal-name") as HTMLInputElement)?.value;
        const username = (document.getElementById("swal-username") as HTMLInputElement)?.value;
        const email = (document.getElementById("swal-email") as HTMLInputElement)?.value;
        const password = (document.getElementById("swal-password") as HTMLInputElement)?.value;

        if (!name || !username || !email) {
          Swal.showValidationMessage("Nama, username, dan email wajib diisi!");
          return false;
        }

        return { name, username, email, password };
      },
    });

    if (!formValues) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://backhct.finuz.com/api/authors/${author.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formValues),
      });

      if (!res.ok) throw new Error("Gagal memperbarui data");

      const updated = await res.json();
      setAuthors((prev) => prev.map((a) => (a.id === author.id ? { ...a, ...updated.data } : a)));

      // Update tampilan lokal tanpa reload
      setAuthors((prev) => prev.map((a) => (a.id === author.id ? { ...a, ...formValues, password: undefined } : a)));

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Data author berhasil diperbarui.",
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

  const filteredAuthors = authors.filter((author) => author.name.toLowerCase().includes(search.toLowerCase()) || author.username.toLowerCase().includes(search.toLowerCase()) || author.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-zinc-300">
      <Sidebar />

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-biru mb-2">Welcome back, User!</h1>
          <p className="text-2xl font-semibold text-biru">Author Management</p>
        </div>

        <div className="bg-gray-200 rounded-xl shadow-md overflow-hidden">
          {/* Header Table */}
          <div className="p-5 border-b border-gray-200">
            <div className="p-5 bg-white flex items-center justify-between rounded-lg shadow-md">
              <div className="flex items-center gap-3 w-full">
                <input
                  type="text"
                  placeholder="Cari author..."
                  value={search}
                  onChange={(e) => {
                    setPage(1); // reset ke halaman 1 tiap kali search berubah
                    setSearch(e.target.value);
                  }}
                  className="border border-gray-400 rounded-md p-2 text-black w-64 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <button onClick={() => setShowModal(true)} className="flex items-center justify-center gap-2 px-6 py-2 bg-blue-900 text-white font-semibold text-xs rounded-xl hover:bg-blue-800 transition shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Add Author</span>
                </button>
              </div>
            </div>
          </div>

          {/* ✅ Modal Pop-Up */}
          {showModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50" onClick={() => setShowModal(false)}>
              <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Author</h2>
                <form onSubmit={handleAddAuthor} className="space-y-4">
                  <div>
                    <label className="block text-sm text-left font-medium text-gray-700 mb-1">Name</label>
                    <input name="name" type="text" className="w-full border border-gray-300 text-black rounded-md p-2 focus:ring-2 focus:ring-blue-400" placeholder="Enter author name" required />
                  </div>

                  <div>
                    <label className="block text-sm text-left font-medium text-gray-700 mb-1">Username</label>
                    <input name="username" type="text" className="w-full border border-gray-300 text-black rounded-md p-2 focus:ring-2 focus:ring-blue-400" placeholder="Enter username" required />
                  </div>

                  <div>
                    <label className="block text-sm text-left font-medium text-gray-700 mb-1">Email</label>
                    <input name="email" type="email" className="w-full border border-gray-300 text-black rounded-md p-2 focus:ring-2 focus:ring-blue-400" placeholder="Enter author email" required />
                  </div>

                  <div>
                    <label className="block text-sm text-left font-medium text-gray-700 mb-1">Password</label>
                    <input name="password" type="password" className="w-full border border-gray-300 text-black rounded-md p-2 focus:ring-2 focus:ring-blue-400" placeholder="Enter author password" required />
                  </div>

                  <div>
                    <label className="block text-sm text-left font-medium text-gray-700 mb-1">Role</label>
                    <select name="role" className="w-full border border-gray-300 text-black rounded-md p-2 focus:ring-2 focus:ring-blue-400" defaultValue="Author">
                      <option value="Author">Author</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 cursor-pointer transition">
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
                <p className="text-center text-gray-500">Loading authors...</p>
              ) : authors.length === 0 ? (
                <p className="text-center text-gray-500">No authors found.</p>
              ) : (
                <table className="border-separate border-spacing-0 w-full shadow-lg rounded-lg">
                  <thead>
                    <tr className="bg-linear-to-r from-golden to-dark-chocolate text-white">
                      <th className="px-6 py-4 text-left text-sm font-semibold rounded-tl-lg">No</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Role</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold rounded-tr-lg">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAuthors.map((author, i) => (
                      <tr key={author.id || i} className={`${i % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                        <td className="px-6 py-4 text-sm text-gray-700 rounded-bl-lg">{i + 1}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{author.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{author.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{author.role}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-3">
                            <button onClick={() => handleEdit(author)} className="text-green-600 hover:text-green-800 cursor-pointer">
                              <PencilSquareIcon className="w-5 h-5" />
                            </button>

                            <button onClick={() => handleDelete(author.id)} className="text-red-600 hover:text-red-800 cursor-pointer">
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
