"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { BuildingOffice2Icon, GlobeAmericasIcon } from "@heroicons/react/24/solid";
import { DocumentTextIcon, Cog6ToothIcon, ExclamationCircleIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { ScienceOutlined, HowToRegOutlined, ShieldOutlined, LockOutline, Sync, Home } from "@mui/icons-material";

export default function TnCPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-golden">
        {/* Hero Section with Background Image */}
        <section className="px-50 bg-hero-pattern bg-cover bg-center h-96 w-full ">
          {/* Content */}
          <div className="relative z-10 h-full flex flex-row items-center justify-around px-4 py-10 md:py-0 md:px-20">
            <div className="flex-col items-center justify-center">
              <h1 className="text-5xl md:text-6xl font-bold text-black mb-4">Terms and Conditions</h1>
              <p className="text-xl text-slate-800 max-w-2xl mx-auto">Understand the requirements for using HCT’s digital and testing services.</p>
            </div>
            <Image src="/TnC.svg" alt="Decorative Line" width={150} height={150} />
          </div>
        </section>
        {/* About TnC */}
        <section className="bg-white/50 backdrop-blur-xl py-12 px-4 w-full mx-auto">
          <div className="max-w-5xl mx-auto my-20 flex flex-row items-center justify-center">
            <Image src="/img/tnc-about.avif" alt="Terms and Conditions About" width={500} height={500} className="rounded-lg mr-5" />
            <div className="mt-8">
              <BuildingOffice2Icon className="w-16 h-16 text-black mr-6" />
              <h2 className="text-4xl font-bold text-gray-900 mb-3">About HCT Co., Ltd.</h2>
              <div className="h-2 w-50 bg-green-600 rounded-xs mb-6" />
              <p className="text-gray-800 mb-4 text-justify">
                HCT Co., Ltd. is a South Korean compliance testing and equipment calibration company that also develops particle counters and antennas. Founded in 2000 as Hyundai Calibration & Certification Technologies Co., the company is
                a spin-off from Hyundai Electronics, the world’s second-largest memory chipmaker. HCT operates testing and calibration sites across Korea, the United States, and China.
              </p>
            </div>
          </div>
        </section>
        {/* Lab Equipment */}
        <section className="py-12 px-4 w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <Image src="/img/lab-equip1.avif" alt="Terms and Conditions Lab Equipment" width={400} height={300} className="rounded-lg mx-auto my-20" />
            <Image src="/img/lab-equip2.avif" alt="Terms and Conditions Lab Equipment" width={400} height={300} className="rounded-lg mx-auto my-20" />
            <Image src="/img/lab-equip3.avif" alt="Terms and Conditions Lab Equipment" width={400} height={300} className="rounded-lg mx-auto my-20" />
            <Image src="/img/lab-equip4.avif" alt="Terms and Conditions Lab Equipment" width={400} height={300} className="rounded-lg mx-auto my-20" />
          </div>
        </section>
        {/* Card Terms and Conditions */}
        <section className="py-12 px-4 w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <DocumentTextIcon className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Acceptance of Terms</h2>
              </div>
              <p className="text-gray-800">By accessing or using our services, you agree to be bound by these Terms & Conditions.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <Cog6ToothIcon className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Scope of Services</h2>
              </div>
              <p className="text-gray-800">HCT provides compliance testing, equipment calibration, and develops specialized technology. Services are provided as is and subject to change.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <ShieldOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Intellectual Property Rights</h2>
              </div>
              <p className="text-gray-800">All content, trademarks, and logos on our digital resources are the property of HCT Co., Ltd. and protected by international copyright laws.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <HowToRegOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">User Responsibilities</h2>
              </div>
              <p className="text-gray-800">You agree to use our services and website for lawful purposes only and not infringe on the rights of others.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <ScienceOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Testing & Calibration Disclaimer</h2>
              </div>
              <p className="text-gray-800">While we strive for accuracy, HCT is not liable for indirect damages arising from the use of our service reports.</p>
              <div className="flex items-center bg-green-500 mt-4 h-18 rounded-md px-4">
                <p className="text-sm font-light text-white ml-1">Important: Results are based on specific conditions and equipment provided.</p>
              </div>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <LockOutline className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Data Protection & Privacy</h2>
              </div>
              <p className="text-gray-800">Our Privacy Policy governs the collection and use of your data. We are committed to protecting your privacy.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <GlobeAmericasIcon className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">International Operation</h2>
              </div>
              <p className="text-gray-800">Your data may be transferred to and processed in countries where we operate, including Korea, the US, and China.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <ExclamationCircleIcon className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Limitation of Liability</h2>
              </div>
              <p className="text-gray-800">HCT will not be liable for any direct or indirect damages resulting from the use or inability to use our services.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <Sync className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Revisions to Terms</h2>
              </div>
              <p className="text-gray-800">We reserve the right to modify these terms at any time. Continued use of our service after changes constitutes acceptance.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center bg-green-600/10 mb-6 h-16 rounded-xl px-4">
                <EnvelopeIcon className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Contact Information</h2>
              </div>
              <p className="text-gray-800">If you have any questions, please contact us at legal@hct.co.kr or through our official website contact page.</p>
            </div>
            {/* copy card di atas untuk item lain */}
          </div>
        </section>
        {/* Process */}
        <section className="py-12 px-4 w-full mx-auto">
          <div className="border-t border-dotted border-black border-4 my-6" />
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-3 mt-20 text-center">Acknowledge and Proceed</h2>
            <p className="text-center text-xl text-gray-900 mt-5 mb-8">By clicking &quot;I Agree&quot;, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.</p>
            <Link href="/">
              <button className="border-4 border-blue-900 text-black font-bold py-3 px-6 rounded-lg mt-4 mb-10 mx-auto block hover:cursor-pointer">
                <Home className="w-6 h-6 mr-2 inline-block" />
                <span>Return to Home</span>
              </button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
