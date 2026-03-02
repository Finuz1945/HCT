"use client";
import React, { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setLoading(true);

      try {
        const res = await fetch("http://backhct.finuz.com/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
          let message = "Login gagal. Silakan coba lagi.";
          if (res.status === 401) message = "Email atau password salah!";
          else if (res.status === 422) message = "Email dan password wajib diisi.";
          else if (res.status === 403) message = "Akses ditolak.";

          Swal.fire({ icon: "error", title: "Login Gagal", text: message });
          return;
        }

        const data = await res.json();

        if (!data?.token || !data?.user?.role) {
          throw new Error("Response login tidak valid");
        }

        // 🔥 NORMALISASI ROLE
        const role = data.user.role.trim().toLowerCase();

        // Simpan session
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify({ ...data.user, role }));

        await Swal.fire({
          icon: "success",
          title: "Login Berhasil",
          text: "Selamat datang kembali!",
          showConfirmButton: false,
          timer: 1200,
        });

        // 🔀 Redirect berdasarkan role
        if (role === "admin") {
          router.push("/admin");
          return;
        }

        if (role === "author") {
          router.push("/author");
          return;
        }

        Swal.fire({
          icon: "warning",
          title: "Role tidak dikenali",
          text: `Role: ${data.user.role}`,
        });
      } catch (err) {
        console.error("Login error:", err);
        Swal.fire({
          icon: "error",
          title: "Koneksi Gagal",
          text: "Tidak dapat terhubung ke server.",
        });
      } finally {
        setLoading(false);
      }
    },
    [email, password, router]
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <Link href="/" className="absolute top-4 left-4 flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </Link>

      <form onSubmit={handleLogin} className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4 text-slate-600">Login</h2>

        <input type="email" placeholder="Email" className="border p-2 w-full mb-3 rounded text-black" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <input type="password" placeholder="Password" className="border p-2 w-full mb-3 rounded text-black" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit" disabled={loading} className={`w-full ${loading ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"} text-white py-2 rounded`}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}
