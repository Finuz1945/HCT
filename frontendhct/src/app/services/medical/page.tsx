"use client";

import Image from "next/image";
import TestFieldCard from "../components/card";
import ServiceLayout from "../components/layout";
import { Wifi } from "@mui/icons-material";

export default function OtaPage() {
  return (
    <>
      <ServiceLayout
        title="Medical Devices"
        description={<>The safety of medical devices used in the diagnosis and treatment of diseases, It can only be fully verified through scientific and systematic testing.</>}
        heroImage="/img/medical.webp"
      >
        {/* ================= DESCRIPTION CARD ================= */}
        <section className="px-6 mt-16 relative z-10">
          <div className="bg-[#e7dcc8] rounded-2xl p-6 max-w-5xl mx-auto shadow-lg">
            <p className="text-xl leading-relaxed mb-4 text-justify">
              “Medical device” means an instrument, machine, device, material, software, or similar product used alone or in combination on humans or animals for the purpose of diagnosing, treating, alleviating, managing, or preventing
              disease, injury, or disability. <br /> <br /> Medical device testing is a process for verifying the safety and effectiveness of medical devices by verifying that they meet national or international standards before being
              marketed in the relevant country. HCT provides product testing and certification services in accordance with national standards.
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
          <h2 className="text-3xl font-bold mb-6 text-white">Test Equipment</h2>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            <Image src="/img/test-ota.webp" alt="Antenna Radiation Performance" width={600} height={400} className="rounded-xl object-cover shadow" />
            <p className="text-xs text-gray-700">Antenna Radiation Performance (OTA) Test Facility - Fully Anechoic Chamber</p>
          </div>
        </section>
      </ServiceLayout>
    </>
  );
}
