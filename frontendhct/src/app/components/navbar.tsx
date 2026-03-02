"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useBranding } from "@/app/context/BrandingContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { branding } = useBranding();

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const logoUrl = branding?.logo ? (branding.logo.startsWith("http") ? branding.logo : `${apiUrl}/storage/${branding.logo}`) : "/img/HCT-LOGO.webp";
  const aboutUsDropdown = [
    { href: "/about/company", label: "Company Profile" },
    { href: "/about/director", label: "Director Message" },
  ];

  const servicesDropdown = [
    { href: "/services/rf", label: "RF Engineering" },
    { href: "/services/wired", label: "Wired Network" },
    { href: "/services/emc", label: "EMC" },
    { href: "/services/sar", label: "SAR" },
    { href: "/services/ota", label: "OTA" },
    { href: "/services/electric", label: "Electric Safety" },
    { href: "/services/medical", label: "Medical Devices" },
    { href: "/services/battery", label: "Battery" },
    { href: "/services/environmental", label: "Environmental reliability" },
    { href: "/services/automotive", label: "Automotive" },
    { href: "/services/defense", label: "Defense" },
    { href: "/services/nuclear", label: "Page Nuclear Power Plants" },
    { href: "/services/software", label: "Software Functional Safety" },
  ];

  return (
    <nav className="bg-white text-black shadow-2xl">
      <div className=" mx-auto py-5 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <Image src={logoUrl || "/img/HCT-LOGO.webp"} alt="HCT Logo" width={180} height={60} unoptimized priority className="h-15 w-45" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {/* About Us with Dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 font-semibold rounded transition hover:text-blue-500 flex items-center gap-1">
                ABOUT US
                <Image src="/dropdown.svg" alt="Arrow Down" width={16} height={16} className="h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                {aboutUsDropdown.map((item) => (
                  <Link key={item.href} href={item.href} className="block px-4 py-2 hover:bg-blue-100 first:rounded-t-lg last:rounded-b-lg transition">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Services with Dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 font-semibold rounded transition hover:text-blue-500 flex items-center gap-1">
                SERVICES
                <Image src="/dropdown.svg" alt="Arrow Down" width={16} height={16} className="h-4 w-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                {servicesDropdown.map((item) => (
                  <Link key={item.href} href={item.href} className="block px-4 py-2 hover:bg-blue-100 first:rounded-t-lg last:rounded-b-lg transition">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* News Link */}
            <Link href="/news" className="px-3 py-2 font-semibold rounded transition hover:text-blue-500">
              NEWS
            </Link>

            {/* Contact Us Link - Dengan bg biru dan rounded */}
            <Link href="/contact" className="px-6 py-2 bg-blue-900 text-white font-semibold rounded-4xl hover:bg-blue-800 transition shadow-md">
              CONTACT US
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md hover:bg-blue-500 transition">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {/* About Us Mobile */}
            <div>
              <button onClick={() => setOpenDropdown(openDropdown === "about" ? null : "about")} className="w-full text-left px-3 py-2 font-semibold rounded hover:bg-gray-100 flex justify-between items-center">
                ABOUT US
                <svg className={`h-4 w-4 transition transform ${openDropdown === "about" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
              {openDropdown === "about" && (
                <div className="pl-4 bg-gray-50 rounded">
                  {aboutUsDropdown.map((item) => (
                    <Link key={item.href} href={item.href} className="block px-3 py-2 text-sm hover:bg-blue-100 rounded transition" onClick={() => setIsOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Services Mobile */}
            <div>
              <button onClick={() => setOpenDropdown(openDropdown === "services" ? null : "services")} className="w-full text-left px-3 py-2 font-semibold rounded hover:bg-gray-100 flex justify-between items-center">
                SERVICES
                <svg className={`h-4 w-4 transition transform ${openDropdown === "services" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
              {openDropdown === "services" && (
                <div className="pl-4 bg-gray-50 rounded">
                  {servicesDropdown.map((item) => (
                    <Link key={item.href} href={item.href} className="block px-3 py-2 text-sm hover:bg-blue-100 rounded transition" onClick={() => setIsOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* News Link */}
            <Link href="/news" className="block px-3 py-2 font-semibold rounded hover:bg-gray-100 transition" onClick={() => setIsOpen(false)}>
              NEWS
            </Link>

            {/* Contact Us Link - Mobile */}
            <Link href="/contact" className="block mt-2 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-center" onClick={() => setIsOpen(false)}>
              CONTACT US
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
