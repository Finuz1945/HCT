"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useState } from "react";
import CookieItem from "../components/toogle";
import { GlobeAmericasIcon } from "@heroicons/react/24/solid";
import { Tune, ShareOutlined, CookieOutlined, Security, ManageAccountsOutlined, DatasetOutlined, HandshakeOutlined, GppMaybeOutlined, Save, ChecklistRtlOutlined, ContactMailOutlined } from "@mui/icons-material";

export default function TnCPage() {
  const [essential] = useState(true);
  const [performance, setPerformance] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  const handleSave = () => {
    const preferences = {
      essential,
      performance,
      analytics,
    };

    // simpan ke localStorage / cookie
    localStorage.setItem("cookie_preferences", JSON.stringify(preferences));

    alert("Preferences saved!");
  };
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-golden">
        {/* Hero Section with Background Image */}
        <section className="px-50 bg-hero-pattern bg-cover bg-center h-96 w-full ">
          {/* Content */}
          <div className="relative z-10 h-full flex flex-row items-center justify-around px-4 py-10 md:py-0 md:px-20">
            <div className="flex-col items-center justify-center">
              <h1 className="text-5xl md:text-6xl font-bold text-black mb-4">Privacy & Cookies Policy</h1>
              <p className="text-xl text-slate-800 max-w-2xl mx-auto">Learn how HCT collects, uses, and protects your data.</p>
            </div>
            <div className="bg-white/50 backdrop-blur-xl rounded-full w-48 h-48 shadow-lg flex items-center justify-center">
              <GppMaybeOutlined className="text-black" sx={{ width: 100, height: 100 }} />
            </div>
          </div>
        </section>
        {/* About TnC */}
        <section className="bg-white/50 backdrop-blur-xl py-12 px-4 w-full mx-auto">
          <div className="max-w-5xl mx-auto my-20 flex flex-row items-center justify-center">
            <Image src="/img/privacy.avif" alt="Terms and Conditions About" width={500} height={500} className="rounded-lg mr-5" />
            <div className="mt-8">
              <HandshakeOutlined className="text-black mr-6" sx={{ width: 64, height: 64 }} />
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Commitment to Your Privacy</h2>
              <div className="h-2 w-50 bg-green-600 rounded-xs mb-6" />
              <p className="text-gray-800 mb-4 text-justify">
                HCT Co., Ltd., a leading compliance testing and equipment calibration provider, operates globally with advanced test labs in Korea, the United States, and China. This policy explains how we handle personal data and use
                cookies on our corporate website.
              </p>
            </div>
          </div>
        </section>
        {/* Card Terms and Conditions */}
        <section className="py-12 px-4 w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center mb-6 h-16 rounded-xl px-4">
                <DatasetOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Information We Collect</h2>
              </div>
              <p className="text-gray-800">We collect personal data you provide, browsing data via cookies, and details from contact/inquiry forms to provide and improve our services.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center mb-6 h-16 rounded-xl px-4">
                <ManageAccountsOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">How We Use Your Information</h2>
              </div>
              <p className="text-gray-800">Your data is used for service improvement, communication with clients, and to meet legal and regulatory compliance obligations.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-centermb-6 h-16 rounded-xl px-4">
                <Security className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Data Protection Measures</h2>
              </div>
              <p className="text-gray-800">We employ robust security measures including data encryption, strict access controls, and secure servers to protect your information.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center  mb-6 h-16 rounded-xl px-4">
                <CookieOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Cookie Policy</h2>
              </div>
              <p className="text-gray-800">We use essential and analytics cookies to enhance website functionality and user experience. Their lifespan varies by type.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center mb-6 h-16 rounded-xl px-4">
                <Tune className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Managing Cookies</h2>
              </div>
              <p className="text-gray-800">You can manage cookie preferences through your browser settings or use opt-out tools. See our detailed instructions for more info.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center mb-6 h-16 rounded-xl px-4">
                <ShareOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Sharing and Disclosure</h2>
              </div>
              <p className="text-gray-800">We do not share your personal data, except when required by law or with trusted service partners under strict confidentiality agreements.</p>
              <div className="flex items-center bg-green-500 mt-4 h-18 rounded-md px-4">
                <p className="text-sm font-light text-white ml-1">Your data is never sold to third parties. We only share information to facilitate our core services.</p>
              </div>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center mb-6 h-16 rounded-xl px-4">
                <Save className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Data Storage & Retention</h2>
              </div>
              <p className="text-gray-800">We store data for as long as necessary to fulfill its purpose and follow secure deletion procedures once it&quot;s no longer needed.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center mb-6 h-16 rounded-xl px-4">
                <GlobeAmericasIcon className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">International Data Transfers</h2>
              </div>
              <p className="text-gray-800">Your data may be processed in our labs and offices in Korea, the United States, and China, under consistent data protection standards.</p>
            </div>
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 shadow-lg">
              <div className="flex items-center mb-6 h-16 rounded-xl px-4">
                <ChecklistRtlOutlined className="w-8 h-8 text-black" />
                <h2 className="text-xl font-semibold text-gray-900 ml-4">Your Rights</h2>
              </div>
              <p className="text-gray-800">You have the right to access, edit, or delete your personal data and to withdraw cookie consent at any time.</p>
            </div>
            {/* copy card di atas untuk item lain */}
          </div>
          <div className="bg-white/30 backdrop-blur-xl rounded-xl px-4 py-6 mt-10 shadow-lg">
            <div className="flex items-center mb-6 h-16 rounded-xl px-4">
              <ContactMailOutlined className="w-8 h-8 text-black" />
              <h2 className="text-xl font-semibold text-gray-900 ml-4">Contact Information</h2>
            </div>
            <p className="text-gray-800">
              For any questions about this policy or your data, please contact our Data Protection Officer at{" "}
              <a className=" underline text-blue-600" href="mailto:privacy@hct.co.kr">
                privacy@hct.co.kr
              </a>{" "}
              .
            </p>
          </div>
        </section>
        {/* Process */}
        <section className="py-12 px-4 w-full mx-auto">
          <div className="border-t border-dotted border-black border-4 my-6" />
          <div className=" flex items-center justify-center">
            <div className="bg-white/30 backdrop-blur-xl rounded-xl px-20 py-6 mt-10 shadow-lg">
              <div className="flex items-center justify-center mb-6 h-16 rounded-xl px-4">
                <h2 className="text-2xl font-bold text-gray-900 ml-4">Cookie Preferences</h2>
              </div>
              <CookieItem label="Essential Cookies" checked={essential} disabled />

              {/* Performance Cookies */}
              <CookieItem label="Performance Cookies" checked={performance} onChange={setPerformance} />

              {/* Analytics Cookies */}
              <CookieItem label="Analytics Cookies" checked={analytics} onChange={setAnalytics} />

              <Link href="/">
                <button className="bg-biru text-white font-medium py-3 px-15 rounded-lg mt-4 mb-10 mx-auto block hover:cursor-pointer" onClick={handleSave}>
                  <span>Save Preferences</span>
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
