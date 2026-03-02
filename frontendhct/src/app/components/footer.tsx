"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { useBranding } from "@/app/context/BrandingContext";

export default function Footer() {
  const { branding } = useBranding();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const logoUrl = branding?.logo ? (branding.logo.startsWith("http") ? branding.logo : `${apiUrl}/storage/${branding.logo}`) : "/img/HCT-LOGO.webp";

  return (
    <footer className="bg-gray-300 text-black pt-12">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Container - Logo, Maps & Address */}
          <div className="flex flex-col mr-5">
            <div className="mb-6">
              <Image src={logoUrl} alt="Logo" width={150} height={50} unoptimized priority />
            </div>

            {/* Maps Embed */}
            <div className="mb-6 rounded-lg overflow-hidden h-48 w-full">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8186118968177!2d106.81666!3d-6.175392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e7d969%3A0x500d6e6cd0b0!2sJakarta!5e0!3m2!1sid!2sid!4v1234567890"
              />
            </div>
          </div>

          {/* Middle Container - Quick Links */}
          <div className="ml-5">
            <h3 className="text-lg font-bold mb-4 text-black">Services</h3>
            <ul className="space-y-3 text-black grid grid-rows-7 grid-cols-2">
              <li>
                <Link href="/services/rf" className="hover:text-blue-400 transition">
                  RF
                </Link>
              </li>
              <li>
                <Link href="/services/wired" className="hover:text-blue-400 transition">
                  Wired
                </Link>
              </li>
              <li>
                <Link href="/services/emc" className="hover:text-blue-400 transition">
                  EMC
                </Link>
              </li>
              <li>
                <Link href="/services/sar" className="hover:text-blue-400 transition">
                  SAR
                </Link>
              </li>
              <li>
                <Link href="/services/ota" className="hover:text-blue-400 transition">
                  OTA
                </Link>
              </li>
              <li>
                <Link href="/services/electrical" className="hover:text-blue-400 transition">
                  Electrical Safety
                </Link>
              </li>
              <li>
                <Link href="/services/medical" className="hover:text-blue-400 transition">
                  Medical
                </Link>
              </li>
              <li>
                <Link href="/services/battery" className="hover:text-blue-400 transition">
                  Battery
                </Link>
              </li>
              <li>
                <Link href="/services/enviroment" className="hover:text-blue-400 transition">
                  Enviromental Realibility
                </Link>
              </li>
              <li>
                <Link href="/services/software" className="hover:text-blue-400 transition">
                  Software
                </Link>
              </li>
              <li>
                <Link href="/services/nuclear" className="hover:text-blue-400 transition">
                  Nuclear
                </Link>
              </li>
              <li>
                <Link href="/services/automative" className="hover:text-blue-400 transition">
                  Automative Electric Test
                </Link>
              </li>
              <li>
                <Link href="/services/defense" className="hover:text-blue-400 transition">
                  Defense
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Container - Contact & Social */}
          <div>
            {/* Search Box */}
            <div className="mb-6">
              <div className="relative">
                <input type="text" placeholder="Search..." className="w-full px-4 py-3 pl-10 bg-white text-black rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none transition" />
                <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Social Media */}
            <p className="font-semibold">Connect with us:</p>
            <div className="mt-6 flex gap-4">
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center">
                <LinkedInIcon className="text-black text-xl" />
              </a>

              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center">
                <InstagramIcon className="text-black text-xl" />
              </a>

              {/* YouTube */}
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center">
                <YouTubeIcon className="text-black text-xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
      </div>
      {/* Copyright */}
      <div className="border-t border-gray-700 bg-white mt-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-black text-sm mx-5">
          <div className="flex gap-6 mt-4 font-semibold md:mt-0">
            <Link href="/TnC" className="hover:text-blue-400 transition">
              Terms and Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-blue-400 transition">
              Disclaimer
            </Link>
            <Link href="/cookies" className="hover:text-blue-400 transition">
              Cookie Policy
            </Link>
          </div>
          <p>Copyright &copy; HCT All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
