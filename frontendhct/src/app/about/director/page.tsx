"use client";
import Footer from "../../components/footer";
import Navbar from "../../components/navbar";
import Image from "next/image";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";

export default function MessagePage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#c2a46f] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* ===== Header ===== */}
          <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
            {/* LEFT - TITLE */}
            <div className="flex items-start gap-4">
              <span className="w-2 h-20 bg-green-600 rounded-sm mt-2"></span>

              <h1 className="text-5xl font-bold leading-tight text-black">
                Directors
                <br />
                <span className="bg-linear-to-r from-black to-slate-400 bg-clip-text text-transparent font-semibold">Message</span>
              </h1>
            </div>

            {/* RIGHT - ICON */}
            <div className="w-30 h-30 bg-white/50 rounded-full flex items-center justify-center shadow-md">
              <ChatBubbleOutlineIcon sx={{ fontSize: 60 }} className="text-black" />
            </div>
          </div>

          {/* ===== Intro Text ===== */}
          <p className="max-w-3xl text-black/80 mb-16 leading-relaxed text-lg text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut liquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in oluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>

          {/* ===== Card ===== */}
          <div className="bg-[#ead8b8] rounded-2xl shadow-xl p-10 flex flex-col lg:flex-row gap-10 items-center">
            {/* Image Section */}
            <div className="relative w-full lg:w-1/3 flex justify-center">
              <div className="absolute -left-4 -top-4 w-40 h-40 bg-linear-to-br from-green-500 to-green-200 rounded-2xl -z-10"></div>

              <Image
                src="/img/director.webp" // ganti sesuai file kamu
                alt="Director"
                width={660}
                height={1060}
                className="object-cover"
              />
            </div>

            {/* Text Section */}
            <div className="lg:w-2/3 text-black">
              <h2 className="text-4xl font-semibold mb-4">
                Lorem ipsum dolor sit amet consectetur.
                <span className="font-semibold"> Mi posuere.</span>
              </h2>

              <p className="mb-4 text-black/80 leading-relaxed text-justify">
                <span className="font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </span>Ut enim ad minim veniam, quis nostrud exercitation ullamco
                laboris nisi ut liquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in oluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                deserunt mollit anim id est laborum.
              </p>

              <p className="text-black/80 leading-relaxed text-justify">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut liquip ex{" "}
                <span className="font-semibold">ea commodo consequat. Duis aute irure dolor in reprehenderit in oluptate velit esse cillum dolore eu fugiat nulla pariatur.</span> Excepteur sint occaecat cupidatat non proident, sunt in culpa
                qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
