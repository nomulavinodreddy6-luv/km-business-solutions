"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "916281020418";
  const defaultText =
    "Hello KM Business Solutions, I would like to know more about your services regarding GST Registration, Trade Licence, Labour Licence, FSSAI Licence and Digital Marketing. Please contact me.";
  const encodedText = encodeURIComponent(defaultText);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact KM Business Solutions on WhatsApp"
      className="pulse-green fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer"
    >
      <MessageCircle className="w-7 h-7 fill-white" />
    </a>
  );
}
