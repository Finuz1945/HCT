"use client";

import Sidebar from "../components/sidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Swal from "sweetalert2";
import { CloudUploadOutlined } from "@mui/icons-material";

export default function LogoPage() {
  const router = useRouter();
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const DEFAULT_LOGO = "/img/HCT-LOGO.webp";
  const [siteName, setSiteName] = useState("HCT Lab Technology");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user || user.role !== "author") {
      router.push("/login");
      return;
    }
    const fetchLogo = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${apiUrl}/api/logo`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Failed to load branding data",
          });
          return;
        }

        const data = await res.json();

        if (data) {
          setSiteName(data.site_name || "");
          if (data.name_logo) {
            setLogoPreview(`${apiUrl}/storage/${data.name_logo}?v=${data.updated_at}`);
          }
        }
      } catch (err) {
        console.error("Error fetching logo", err);
      }
    };

    fetchLogo();
  }, [router, apiUrl]);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Unauthorized",
        text: "Silakan login ulang.",
      });
      router.push("/login");
      return;
    }

    const formData = new FormData();
    formData.append("site_name", siteName);

    if (logoFile) {
      formData.append("logo", logoFile);
    }

    // 🔄 Loading
    Swal.fire({
      title: "Saving...",
      text: "Updating branding data",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const res = await fetch(`${apiUrl}/api/logo`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update branding");
      }

      // ✅ Success
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Branding updated successfully",
        timer: 1800,
        showConfirmButton: false,
      });

      // update preview kalau backend balikin data
      if (data.data?.name_logo) {
        setLogoPreview(`${apiUrl}/storage/${data.data.name_logo}`);
      }
      if (data.data?.site_name) {
        setSiteName(data.data.site_name);
      }

      // 🔄 Refresh logo di navbar dengan window reload
      setTimeout(() => {
        window.location.reload();
      }, 1800);
    } catch (error: unknown) {
      console.error(error);

      let message = "Something went wrong";

      if (error instanceof Error) {
        message = error.message;
      }

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: message,
      });
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    // 🔒 Validasi tipe file
    if (!["image/webp", "image/avif"].includes(file.type)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid file",
        text: "Only WEBP or AVIF images are allowed",
      });
      return;
    }

    // 🔒 Validasi size (2MB)
    if (file.size > 2 * 1024 * 1024) {
      Swal.fire({
        icon: "warning",
        title: "File too large",
        text: "Maximum file size is 2MB",
      });
      return;
    }

    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  return (
    <div className="flex min-h-screen bg-zinc-300">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-biru mb-2">Welcome back!</h1>
          <p className="text-2xl font-semibold text-biru">Change Logo</p>
        </div>

        <div className="space-y-6 max-w-7xl">
          {/* ================= CURRENT BRANDING ================= */}
          <div className="bg-gray-100 rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Current Branding</h3>
            <hr className="mb-6" />

            <div className="flex flex-col items-center justify-center bg-gray-200 rounded-lg h-56 gap-3">
              <Image src={logoPreview || DEFAULT_LOGO} alt="Current Logo" width={180} height={80} unoptimized className="object-contain" />
              <p className="text-gray-700 font-semibold text-lg">{siteName}</p>
            </div>
          </div>

          {/* ================= UPDATE BRANDING ================= */}
          <div className="bg-gray-100 rounded-xl shadow-md p-6 space-y-6">
            <h3 className="text-lg font-semibold text-gray-800">Update Branding</h3>
            <hr />

            {/* Upload Logo */}
            <label
              htmlFor="logoUpload"
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-200 hover:bg-gray-300 transition"
            >
              <CloudUploadOutlined className="text-slate-500" sx={{ fontSize: 50 }} />

              <p className="text-sm text-gray-700 font-medium">{isDragging ? "Drop image here" : "Click to upload or drag and drop"}</p>
              <p className="text-xs text-gray-500">WEBP or AVIF (MAX. 2MB)</p>
              <p className="text-xs text-gray-400 mt-2">Recommended size: 500×500px</p>

              <input id="logoUpload" type="file" accept=".webp,.avif" className="hidden" onChange={handleLogoChange} />
            </label>

            {/* Site Name Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Site Name</label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Enter site name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* ================= ACTION BUTTONS ================= */}
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => router.back()} className="px-5 py-2 rounded-lg bg-white/30 text-gray-700 font-semibold hover:bg-gray-400 shadow transition">
              Cancel
            </button>

            <button type="button" onClick={handleSave} className="px-6 py-2 rounded-lg bg-blue-700 text-white font-semibold hover:bg-blue-800 shadow transition cursor-pointer">
              Save Changes
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
