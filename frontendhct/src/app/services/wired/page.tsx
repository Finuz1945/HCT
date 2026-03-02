"use client";

import Image from "next/image";
import TestFieldCard from "../components/card";
import ServiceLayout from "../components/layout";
import { Wifi } from "@mui/icons-material";

export default function WiredPage() {
  return (
    <>
      <ServiceLayout
        title="Wired"
        description={<>To protect the stability of public communication networks and ensure the safety of users, All wired terminal devices must undergo conformity testing according to technical standards.</>}
        heroImage="/img/wired.webp"
      >
        {/* ================= DESCRIPTION CARD ================= */}
        <section className="px-6 mt-16 relative z-10">
          <div className="bg-[#e7dcc8] rounded-2xl p-6 max-w-5xl mx-auto shadow-lg">
            <p className="text-xl leading-relaxed mb-4">
              Wired communication, a communication method using wires, offers the advantage of a stable, high-quality transmission path compared to wireless communication, and the ability to branch off along the way. Due to concerns about
              electrical safety and electromagnetic compatibility, wired communication testing is supported to ensure that terminal devices connected to telecommunication lines comply with relevant technical standards.
            </p>
          </div>
        </section>

        {/* ================= TEST COMPETENCY ================= */}
        <section className="pt-20 max-w-6xl mx-auto px-8">
          {/* LEFT TEXT */}
          <div>
            <h2 className="text-xl font-semibold text-white">Test Competency</h2>
          </div>

          {/* RIGHT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <h3 className="text-3xl font-bold text-white">Test Field</h3>
            <TestFieldCard number="01" title="ITE" icon={<Wifi />} />
          </div>
        </section>

        {/* ================= TARGET DEVICE ================= */}
        <section className="px-8 pt-16 max-w-6xl mx-auto grid grid-cols-1 gap-3">
          <div className="grid grid-cols-4 gap-3">
            <h2 className="text-3xl font-bold text-white mb-2">Target Device</h2>
            <div className="max-w-xl col-start-2 col-end-4">
              <div className="grid grid-cols-1 gap-3">
                <h3 className="text-lg text-white font-bold mb-4">Target Products Example</h3>
                <div className="grid grid-cols-2 md:grid-cols-2 grid-flow-col gap-4">
                  {["set-top box", "landline phone"].map((item, i) => (
                    <span key={i} className="bg-white/40 px-2 py-4 rounded-lg text-sm text-center shadow">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TEST EQUIPMENT ================= */}
        <section className="px-8 pt-20 pb-24 max-w-6xl mx-auto grid grid-cols-2 gap-6">
          <h2 className="text-3xl font-bold mb-6 text-white">Test Equipment</h2>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            <Image src="/img/test-wired.webp" alt="Wired Telecommunication" width={600} height={400} className="rounded-xl object-cover shadow" />
            <p className="text-xs text-gray-700">Telecommunication test equipment- Sound pressure meter, etc.</p>
          </div>
        </section>
      </ServiceLayout>
    </>
  );
}
