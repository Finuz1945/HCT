"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { useBranding } from "@/app/context/BrandingContext";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { branding } = useBranding();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const logoUrl = branding?.logo ? (branding.logo.startsWith("http") ? branding.logo : `${apiUrl}/storage/${branding.logo}`) : "/img/HCT-LOGO.webp";

  const handleLogout = async () => {
    const confirm = await Swal.fire({
      title: "Logout?",
      text: "Anda yakin ingin keluar?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Logout",
      cancelButtonText: "Batal",
    });

    if (!confirm.isConfirmed) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    Swal.fire({
      icon: "success",
      title: "Berhasil Logout",
      showConfirmButton: false,
      timer: 1200,
    });

    router.push("/login");
  };

  return (
    <aside className="w-70 bg-linear-to-b from-white to-golden ml-3 mb-6 mt-3 rounded-lg shadow-lg flex flex-col">
      {/* Logo */}
      <div className="flex flex-col items-center my-8 gap-2">
        <Image src={logoUrl} alt="Logo" width={180} height={60} unoptimized priority className="object-contain" />
        {branding?.siteName && <p className="text-sm font-semibold text-gray-700">{branding.siteName}</p>}
      </div>

      {/* Menu */}
      <nav className="space-y-4 flex-1">
        {[
          {
            label: "Dashboard",
            href: "/admin",
            icon: <DashboardOutlinedIcon className="w-5 h-5" />,
          },
          {
            label: "Author",
            href: "/admin/author_management",
            icon: <PersonOutlineIcon className="w-5 h-5" />,
          },
          {
            label: "Categories",
            href: "/admin/category_management",
            icon: <CategoryOutlinedIcon className="w-5 h-5" />,
          },
        ].map((item, idx) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={idx}
              href={item.href}
              className={`relative w-full flex items-center gap-3 px-10 py-3 rounded-lg transition
                ${isActive ? "text-gray-800 font-semibold bg-white/30" : "text-gray-700 hover:bg-white/20"}`}
            >
              {isActive && <span className="absolute left-0 top-0 bottom-0 w-2 bg-green-500 rounded-r-lg" />}
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* 🔴 Logout Button */}
      <div className="p-6">
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition cursor-pointer">
          <LogoutOutlinedIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
