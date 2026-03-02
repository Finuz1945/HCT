"use client";

import Image from "next/image";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

type ServiceLayoutProps = {
  title: string;
  description: React.ReactNode;
  heroImage: string;
  children: React.ReactNode;
};

export default function ServiceLayout({ title, description, heroImage, children }: ServiceLayoutProps) {
  return (
    <>
      <Navbar />

      <main className="bg-golden text-black">
        {/* ================= HEADER ================= */}
        <section className="px-8 pt-24 pb-16 max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-2">{title}</h1>
          <div className="text-sm max-w-96">{description}</div>
        </section>

        {/* ================= HERO IMAGE ================= */}
        <section className="w-full">
          <Image src={heroImage} alt={title} width={1600} height={700} className="w-full object-cover" priority />
        </section>

        {/* ================= PAGE CONTENT ================= */}
        {children}
      </main>

      <Footer />
    </>
  );
}
