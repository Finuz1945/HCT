"use client";

import Image from "next/image";
import TestFieldCard from "../components/card";
import ServiceLayout from "../components/layout";
import { Bolt, Whatshot, OfflineBolt, Settings } from "@mui/icons-material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRadiation } from "@fortawesome/free-solid-svg-icons";

export default function ElectricPage() {
  return (
    <>
      <ServiceLayout
        title="Electrical safety"
        description={<>The most basic promise to prove the reliability of the product and ensure the safety of consumers. Electrical safety testing is an essential verification process for all products.</>}
        heroImage="/img/electric.webp"
      >
        {/* ================= DESCRIPTION CARD ================= */}
        <section className="px-6 mt-16 relative z-10">
          <div className="bg-[#e7dcc8] rounded-2xl p-6 max-w-5xl mx-auto shadow-lg">
            <p className="text-xl leading-relaxed mb-4">
              Electrical safety is a set of rules established to protect against the hazards of electrical appliances.Each country around the world establishes standards and regulations tailored to its electrical appliance usage environment
              and operates a certification system. Accordingly, HCT provides product testing and certification services in accordance with each country&rsquo;s standards.
            </p>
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
              <TestFieldCard number="01" title="Electric shock hazard test" icon={<Bolt />} />
              <TestFieldCard number="02" title="Fire hazard test" icon={<Whatshot />} />
              <TestFieldCard number="03" title="Energy hazard test" icon={<OfflineBolt />} />
              <TestFieldCard number="04" title="Mechanical hazard test" icon={<Settings />} />
              <TestFieldCard number="05" title="Radiation hazard testing" icon={<FontAwesomeIcon icon={faRadiation} />} />
            </div>
          </div>
        </section>

        {/* ================= TARGET DEVICE ================= */}
        <section className="px-8 pt-16 max-w-6xl mx-auto grid grid-cols-1 gap-3">
          <div className="grid grid-cols-4 gap-3">
            <h2 className="text-3xl text-white font-bold mb-2">Target Device</h2>
            <div className="max-w-xl col-start-2 col-end-4">
              <div className="grid grid-cols-1 gap-3">
                <h3 className="text-lg text-white font-bold mb-4">Target Products Example</h3>
                <div className="grid grid-cols-4 md:grid-cols-4 gap-4">
                  {["Smartphone", "Tablet", "Industrial PDAs", "Laptop", "Router", "Hostpot", "Smartwatch", "Telematics", "Blackbox"].map((item, i) => (
                    <span key={i} className="bg-white/40 px-1 py-4 rounded-lg text-sm text-center shadow">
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
    </>
  );
}
