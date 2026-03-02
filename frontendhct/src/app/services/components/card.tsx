"use client";

import React from "react";

type TestFieldCardProps = {
  number: string;
  title: string;
  icon: React.ReactNode;
};

export default function TestFieldCard({ number, title, icon }: TestFieldCardProps) {
  return (
    <div className="relative bg-white/40 rounded-2xl p-6 h-36 shadow-lg">
      {/* Icon kanan atas */}
      <div className="absolute top-4 right-4 text-green-500 text-3xl">{icon}</div>

      {/* Text bawah */}
      <div className="flex flex-col justify-end h-full">
        <span className="text-lg font-semibold">{number}</span>
        <span className="text-xl font-bold tracking-wide">{title}</span>
      </div>
    </div>
  );
}
