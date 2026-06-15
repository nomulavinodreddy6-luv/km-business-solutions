"use client";

import { Phone } from "lucide-react";

export default function CallButton() {
  return (
    <a
      href="tel:+916281020418"
      aria-label="Call KM Business Solutions"
      className="lg:hidden fixed bottom-6 left-6 z-40 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer"
      style={{
        boxShadow: "0 4px 14px 0 rgba(2, 132, 199, 0.4)",
      }}
    >
      <Phone className="w-6 h-6 fill-white" />
    </a>
  );
}
