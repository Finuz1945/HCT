"use client";

import Image from "next/image";
import Sidebar from "./components/sidebar";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

type Author = {
  id: number;
  name: string;
  username?: string;
  email?: string;
  created_at: string;
  updated_at: string;
};

export default function AdminPage() {
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // State untuk dynamic data
  const [authorCount, setAuthorCount] = useState(0);
  const [articleCount, setArticleCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [categories, setCategories] = useState<Array<{ id: number; name: string; description: string }>>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch data on mount
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const token = localStorage.getItem("token");

    if (!user || user.role !== "admin") {
      router.push("/login");
    }

    if (!token) {
      router.push("/login");
      return;
    }

    // Fetch authors
    const fetchAuthors = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/authors`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const authorList = Array.isArray(data) ? data : data.data || [];
        setAuthors(authorList);
        setAuthorCount(data.pagination?.total || authorList.length);
      } catch (error) {
        console.error("Failed to fetch authors:", error);
      }
    };

    // Fetch articles count
    const fetchArticles = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/news`);
        const data = await res.json();
        const newsList = Array.isArray(data) ? data : data.data || [];
        setArticleCount(newsList.length);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      }
    };

    // Fetch categories
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/categories`);
        const data = await res.json();
        const categoryList = Array.isArray(data) ? data : data.data || [];
        setCategories(categoryList);
        setCategoryCount(data.pagination?.total || categoryList.length);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    Promise.all([fetchAuthors(), fetchArticles(), fetchCategories()]).then(() => {
      setLoading(false);
    });
  }, [router, apiUrl]);

  const statsCards = [
    {
      id: 1,
      icon: <Image src="/article.svg" alt="Article card" width={50} height={50} />,
      title: "Jumlah Article",
      count: articleCount,
      bgColor: "bg-blue-50",
    },
    {
      id: 2,
      icon: <Image src="/authors.svg" alt="Author card" width={50} height={50} />,
      title: "Jumlah Author",
      count: authorCount,
      bgColor: "bg-blue-50",
    },
    {
      id: 3,
      icon: <Image src="/article.svg" alt="Category card" width={50} height={50} />,
      title: "Jumlah Kategori",
      count: categoryCount,
      bgColor: "bg-blue-50",
    },
  ];

  // Helper function untuk determine login status
  const getLoginStatus = (lastUpdated: string): "Active" | "Inactive" => {
    const lastDate = new Date(lastUpdated);
    const today = new Date();
    const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 7 ? "Active" : "Inactive";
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

  return (
    <>
      <div className="flex min-h-screen bg-zinc-300">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-biru mb-2">Welcome back, User!</h1>
            <p className="text-2xl font-semibold text-biru">Dashboard</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {statsCards.map((card) => (
              <div key={card.id} className="bg-gray-200 rounded-xl p-8 shadow-md hover:shadow-lg transition cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-white shadow-md rounded-lg p-5 mb-2">{card.icon}</div>
                  <button>
                    {" "}
                    <Image src="/swipe-right.svg" alt="Arrow Right" width={50} height={50} />
                  </button>
                </div>
                <p className="text-6xl font-bold text-biru mb-2 ml-1">{card.count}</p>
                <p className="text-xl text-biru font-semibold ml-1">{card.title}</p>
              </div>
            ))}
          </div>

          {/* Categories Section */}
          <div className="bg-gray-200 rounded-xl p-8 shadow-md mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="bg-white shadow-md rounded-lg p-5">
                  <svg className="w-10 h-10" fill="none" stroke="#40AB48" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                </span>
                <h3 className="text-xl font-semibold text-biru">Kategori Artikel</h3>
              </div>
              <button>
                {" "}
                <Image src="/swipe-right.svg" alt="Arrow Right" width={50} height={50} />
              </button>
            </div>

            <div className="space-y-3">
              {categories.map((category, idx) => (
                <div key={idx} className="flex items-center justify-between p-5 rounded-lg bg-linear-to-r from-white to-golden transition">
                  <span className="font-semibold text-biru text-2xl">{category.name}</span>
                  <span className={"text-biru font-semibold text-2xl"}>{category.id}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Author Login Status Table */}
          <div className="bg-gray-200 rounded-xl shadow-md overflow-hidden">
            <div className="p-8 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-biru">Author Login Status</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="border-separate border-spacing-0 w-7xl mx-auto mb-5 shadow-lg rounded-lg">
                <thead>
                  <tr className="bg-linear-to-r from-golden to-dark-chocolate text-white">
                    <th className="px-6 py-4 text-left text-sm font-semibold rounded-tl-lg">No</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold rounded-tr-lg">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                        Loading...
                      </td>
                    </tr>
                  ) : authors.length > 0 ? (
                    authors.map((author, idx) => {
                      const status = getLoginStatus(author.updated_at);
                      const lastDate = new Date(author.updated_at).toLocaleDateString("id-ID", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      });
                      return (
                        <tr key={author.id} className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} ${idx === authors.length - 1 ? "rounded-b-lg overflow-hidden" : ""}`}>
                          <td className={`px-6 py-4 text-sm text-gray-700 ${idx === authors.length - 1 ? "rounded-bl-lg" : ""}`}>{idx + 1}</td>
                          <td className="px-6 py-4 text-sm text-gray-700">{author.name}</td>
                          <td className="px-6 py-4 text-sm text-gray-700">{lastDate}</td>
                          <td className="px-6 py-4 text-sm">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{status}</span>
                          </td>

                          {/* Kolom Aksi */}
                          <td className={`px-6 py-4 text-center space-x-3 ${idx === authors.length - 1 ? "rounded-br-lg" : ""}`}>
                            <button onClick={() => handleEdit(author)} className="text-green-600 hover:text-green-800 cursor-pointer">
                              <PencilSquareIcon className="w-5 h-5" />
                            </button>

                            <button onClick={() => handleDelete(author.id)} className="text-red-600 hover:text-red-800 cursor-pointer">
                              <TrashIcon className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                        No authors found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
