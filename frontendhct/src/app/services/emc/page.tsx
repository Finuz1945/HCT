"use client";

import Image from "next/image";
import TestFieldCard from "../components/card";
import ServiceLayout from "../components/layout";
import { Wifi, Grass, MilitaryTech, DirectionsCarFilledOutlined } from "@mui/icons-material";

export default function EmcPage() {
  return (
    <>
      <ServiceLayout
        title="Electromagnetic Compatibility"
        description={<>The most basic performance that all electronic devices must have, EMC testing ensures that products operate flawlessly in unseen radio environments.</>}
        heroImage="/img/electro.webp"
      >
        {/* ================= DESCRIPTION CARD ================= */}
        <section className="px-6 mt-16 relative z-10">
          <div className="bg-[#e7dcc8] rounded-2xl p-6 max-w-5xl mx-auto shadow-lg">
            <p className="text-xl leading-relaxed mb-4">
              EMC (Electromagnetic Compatibility) is a test that ensures electromagnetic compatibility by managing the amount of electromagnetic noise emitted by electronic devices below the level specified in the standard to prevent
              interference with other electronic devices (EMI, electromagnetic interference) and by managing the performance of electronic devices to maintain performance even in strong external electromagnetic noise environments (EMS,
              electromagnetic immunity).
            </p>
            <p className="text-xl leading-relaxed mb-4">EMC is a basic performance requirement for all electronic devices, and it not only protects the radio environment, but is also a mandatory requirement in major overseas markets.</p>
          </div>
        </section>

        {/* ================= TEST COMPETENCY ================= */}
        <section className="pt-20 max-w-6xl mx-auto px-8">
          {/* LEFT TEXT */}
          <div>
            <h2 className="text-xl text-white font-semibold">Test Competency</h2>
          </div>

          {/* RIGHT CARDS */}
          <div className="grid grid-cols-3">
            <h3 className="text-3xl text-white font-bold">Test Field</h3>
            <div className="grid grid-cols-3 sm:grid-cols-3 gap-6 col-span-2">
              <TestFieldCard number="01" title="ITE" icon={<Wifi />} />
              <TestFieldCard number="02" title="Environment" icon={<Grass />} />
              <TestFieldCard number="03" title="Military" icon={<MilitaryTech />} />
              <TestFieldCard number="04" title="Automotive" icon={<DirectionsCarFilledOutlined />} />
            </div>
          </div>
        </section>

        {/* ================= TARGET DEVICE ================= */}
        <section className="px-8 pt-16 max-w-6xl mx-auto grid grid-cols-1 gap-3">
          <div className="grid grid-cols-4 gap-3">
            <h2 className="text-3xl text-white font-bold mb-2">Target Device</h2>
            <div className="max-w-xl col-start-2 col-end-4">
              <p className="text-lg mb-6">RF communication technology is being utilized in various fields of modern society.</p>
              <div className="grid grid-cols-1 gap-3">
                <h3 className="text-lg text-white font-bold mb-4">Target Products Example</h3>
                <div className="grid grid-cols-4 md:grid-cols-4 grid-flow-col gap-4">
                  {["Smartphone", "Tablet", "PC", "Monitor"].map((item, i) => (
                    <span key={i} className="bg-[#e7dcc8] px-4 py-4 rounded-lg text-sm text-center shadow">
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
          <h2 className="text-3xl text-white font-bold mb-6">Test Equipment</h2>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            <Image src="/img/emc.webp" alt="Electromagnetic Compatibility" width={600} height={400} className="rounded-xl object-cover shadow" />
            <p className="text-xs text-gray-700">Electromagnetic Compatibility (EMC) Testing Equipment- 10m chamber, etc.</p>
          </div>
        </section>
      </ServiceLayout>
      {/* <Footer /> */}
    </>
  );
}
