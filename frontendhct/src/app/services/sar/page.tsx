"use client";

import Image from "next/image";
import TestFieldCard from "../components/card";
import ServiceLayout from "../components/layout";
import { Wifi } from "@mui/icons-material";

export default function SarPage() {
  return (
    <>
      <ServiceLayout
        title="Specific Absorption Rate"
        description={<>The SAR test, which quantitatively evaluates the thermal effect of electromagnetic waves absorbed by the human body. It is an essential verification process to prove the safety of a product and gain user trust.</>}
        heroImage="/img/sar.webp"
      >
        {/* ================= DESCRIPTION CARD ================= */}
        <section className="px-6 mt-16 relative z-10">
          <div className="bg-[#e7dcc8] rounded-2xl p-6 max-w-5xl mx-auto shadow-lg">
            <p className="text-xl leading-relaxed mb-4 text-justify">
              Electromagnetic waves are generated when using electronic devices (cell phones, computers, microwave ovens, etc.) in everyday life. The unit that indicates the amount of energy (unit: W/kg) absorbed by the human or animal body
              from these electromagnetic waves is the Specific Absorption Rate (SAR). <br /> <br /> When the human body is exposed to low-frequency (low-frequency, 1 Hz to 100 kHz) electromagnetic waves, the induced current stimulates
              nerves (stimulation). Exposure to high-frequency (high-frequency, 100 kHz to 10 GHz) electromagnetic waves causes a thermal effect that raises body temperature. Cell phone electromagnetic waves, being high-frequency, can cause
              a rise in body temperature, and this thermal effect is quantitatively expressed as SAR.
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
                  {["Smartphone", "Tablet"].map((item, i) => (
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
            <Image src="/img/test-sar.webp" alt="Specific Absorption Rate" width={600} height={400} className="rounded-xl object-cover shadow" />
            <p className="text-xs text-gray-700">Specific Absorption Rate (SAR) testing equipment- Dasy5, etc</p>
          </div>
        </section>
      </ServiceLayout>
    </>
  );
}
