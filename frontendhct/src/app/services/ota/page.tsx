"use client";

import Image from "next/image";
import TestFieldCard from "../components/card";
import ServiceLayout from "../components/layout";
import { Wifi } from "@mui/icons-material";

export default function OtaPage() {
  return (
    <>
      <ServiceLayout
        title="Over the Air"
        description={<>The most reliable way to prove communication performance in real-world usage environments, OTA testing is an essential process to objectively verify the transmission and reception sensitivity of wireless devices.</>}
        heroImage="/img/ota.webp"
      >
        {/* ================= DESCRIPTION CARD ================= */}
        <section className="px-6 mt-16 relative z-10">
          <div className="bg-[#e7dcc8] rounded-2xl p-6 max-w-5xl mx-auto shadow-lg">
            <p className="text-xl leading-relaxed mb-4 text-justify">
              Over the Air (OTA) is a test defined by the CTIA (Communications Telecommunications Industry Association) to measure antenna performance in free space and under real-world conditions within an anechoic chamber. OTA testing
              consists of items verifying the radiated power (TRP) and received signal integrity (TIS) of CTIA wireless terminals, and is targeted at major standards organizations and telecommunications carriers in North America and around
              the world. <br /> <br /> In addition to GSM/WCDMA/LTE OTA testing, A-GPS OTA, which measures the reception sensitivity of GPS receivers embedded in mobile devices in accordance with FCC E911 requirements, and CWG-RF testing,
              one of the WiFi Alliance test items, are also required.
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
