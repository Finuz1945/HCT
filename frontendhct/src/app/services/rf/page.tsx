"use client";

import Image from "next/image";
import TestFieldCard from "../components/card";
import ServiceLayout from "../components/layout";
import { Wifi, Grass, MilitaryTech } from "@mui/icons-material";

export default function RadioFrequencyPage() {
  return (
    <>
      <ServiceLayout
        title="Radio Frequency"
        description={
          <>
            Product performance, human safety, and efficient use of radio resources.
            <br />
            It starts with reliable RF testing and certification.
          </>
        }
        heroImage="/img/rf.webp"
      >
        {/* ================= DESCRIPTION CARD ================= */}
        <section className="px-6 mt-16 relative z-10">
          <div className="bg-[#e7dcc8] rounded-2xl p-6 max-w-5xl mx-auto shadow-lg">
            <p className="text-xl leading-relaxed mb-4">RF (Radio Frequency, wireless communication) is a general term for transmitting and receiving information using radio waves.</p>
            <p className="text-xl leading-relaxed mb-4">The frequencies used in wireless communication range from hundreds of kHz to tens of GHz, and frequencies are allocated according to the type of purpose of communication.</p>
            <p className="text-xl leading-relaxed">
              To protect public networks, eliminate interference with other products, and reduce risks to human health, RF testing and certification must be conducted in accordance with national technical standards and laws.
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
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <h3 className="text-3xl text-white font-bold">Test Field</h3>
            <TestFieldCard number="01" title="ITE" icon={<Wifi />} />
            <TestFieldCard number="02" title="Environment" icon={<Grass />} />
            <TestFieldCard number="03" title="Military" icon={<MilitaryTech />} />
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
                  {["Smartphone", "Tablet", "Bluetooth", "WiFi Device"].map((item, i) => (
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
            <Image src="/img/test-rf.webp" alt="RF Chamber" width={600} height={400} className="rounded-xl object-cover shadow" />
            <p className="text-xs text-gray-700">Radio Frequency (RF) testing equipment – RSE Chamber, etc.</p>
          </div>
        </section>
      </ServiceLayout>
      {/* <Footer /> */}
    </>
  );
}
