"use client";

import React, { useState } from "react";
import { PhoneCall, Check, Loader2 } from "lucide-react";

interface EnquiryFormProps {
  preselectedService?: string;
  serviceLabel?: string;
}

export default function EnquiryForm({
  preselectedService = "general",
  serviceLabel = "Business Setup Consultation",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!phone.trim()) {
      setError("Please enter your phone number");
      return;
    } else if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""))) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    setIsSubmitting(true);

    try {
      // API call mock (webhook / api route ready)
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setIsSuccess(true);
      setName("");
      setPhone("");
    } catch (err) {
      setError("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-accent-50 dark:bg-emerald-950/20 border border-accent-200 dark:border-emerald-900/50 p-6 rounded-xl flex items-center gap-4 text-emerald-800 dark:text-emerald-300">
        <div className="bg-accent-500 text-white p-2 rounded-full shrink-0">
          <Check className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm sm:text-base">We will call you back!</h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Thank you. We have received your inquiry for <strong>{serviceLabel}</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 dark:bg-primary-900/20 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-xl shadow-sm">
      <h4 className="font-bold text-base text-slate-900 dark:text-white mb-1 flex items-center gap-2">
        <PhoneCall className="w-4 h-4 text-accent-500" />
        <span>Request a Call Back</span>
      </h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
        Need assistance with {serviceLabel}? Let us call you to answer your questions.
      </p>

      {error && <p className="text-red-500 text-xs font-semibold mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          className="flex-grow text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 transition-all"
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Your Phone Number"
          className="flex-grow text-xs px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 transition-all"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-bold text-xs py-2.5 px-5 rounded-lg shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          {isSubmitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <span>Call Me Back</span>
          )}
        </button>
      </form>
    </div>
  );
}
