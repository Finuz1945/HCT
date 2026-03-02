"use client";

import Sidebar from "../components/sidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

type SocialApiItem = {
  id: number;
  link: string;
};

export default function LogoPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  type SocialMap = {
    id?: number;
    link: string;
  };
  const [socials, setSocials] = useState<Record<string, SocialMap>>({
    linkedin: { link: "" },
    instagram: { link: "" },
    youtube: { link: "" },
  });

  // 🔐 Auth guard
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user || user.role !== "author") {
      router.push("/login");
    }
  }, [router]);

  // 📥 GET DATA
  useEffect(() => {
    fetch("http://backhct.finuz.com/api/social")
      .then((res) => res.json())
      .then((data: SocialApiItem[]) => {
        const keys: ("linkedin" | "instagram" | "youtube")[] = ["linkedin", "instagram", "youtube"];

        const mapped: Record<string, SocialMap> = {
          linkedin: { link: "" },
          instagram: { link: "" },
          youtube: { link: "" },
        };

        data.forEach((item, index) => {
          const key = keys[index];
          if (key) {
            mapped[key] = {
              id: item.id,
              link: item.link,
            };
          }
        });

        setSocials(mapped);
      })
      .catch((err) => console.error(err));
  }, []);

  // ✍️ Handle input
  const handleChange = (key: string, value: string) => {
    setSocials((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        link: value,
      },
    }));
  };

  // 💾 SAVE
  const handleSave = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      for (const key of Object.keys(socials)) {
        const item = socials[key];
        if (!item.link) continue;

        const payload = {
          link: item.link,
        };

        if (item.id) {
          await fetch(`http://backhct.finuz.com/api/social/${item.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          });
        } else {
          await fetch("http://backhct.finuz.com/api/social", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          });
        }
      }

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Social media updated successfully",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update social media",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-300">
      <Sidebar />

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-biru mb-2">Welcome back!</h1>
          <p className="text-2xl font-semibold text-biru">Change Social Media</p>
        </div>

        <div className="bg-gray-200 rounded-xl shadow-md p-8 max-w-7xl">
          <div className="space-y-5">
            {/* LinkedIn */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">LinkedIn URL</label>
              <input
                type="text"
                value={socials.linkedin.link}
                onChange={(e) => handleChange("linkedin", e.target.value)}
                placeholder="https://linkedin.com/company/..."
                className="
      w-full px-4 py-3
      rounded-lg
      border-2 border-gray-300
      bg-white
      text-black
      placeholder-gray-300
      focus:outline-none
      focus:ring-2 focus:ring-blue-400
    "
              />
            </div>

            {/* Instagram */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Instagram URL</label>
              <input
                type="text"
                value={socials.instagram.link}
                onChange={(e) => handleChange("instagram", e.target.value)}
                placeholder="https://instagram.com/..."
                className="
      w-full px-4 py-3
      rounded-lg
      border-2 border-gray-300
      bg-white
      text-black
      placeholder-gray-300
      focus:outline-none
      focus:ring-2 focus:ring-blue-400
    "
              />
            </div>

            {/* YouTube */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Youtube URL</label>
              <input
                type="text"
                value={socials.youtube.link}
                onChange={(e) => handleChange("youtube", e.target.value)}
                placeholder="https://youtube.com/..."
                className="
      w-full px-4 py-3
      rounded-lg
      border-2 border-gray-300
      bg-white
      text-black
      placeholder-gray-300
      focus:outline-none
      focus:ring-2 focus:ring-blue-400
    "
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <button className="px-6 py-2 rounded-lg bg-gray-500 font-semibold cursor-pointer" onClick={() => router.back()}>
              Cancel
            </button>

            <button className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold cursor-pointer" onClick={handleSave} disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
