"use client";

import React, { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface ContactFormProps {
  compact?: boolean;
}

export default function ContactForm({ compact = false }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const services = [
    { value: "gst", label: "GST Registration & Filing" },
    { value: "trade-licence", label: "Trade Licence Application" },
    { value: "labour-licence", label: "Labour Licence Registration" },
    { value: "fssai", label: "FSSAI Food Licence" },
    { value: "seo", label: "SEO Services" },
    { value: "google-profile", label: "Google Business Profile Opt." },
    { value: "marketing", label: "Digital Marketing Agency Services" },
    { value: "other", label: "General Business Enquiry" },
  ];

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      tempErrors.name = "Full Name is required";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/[\s-]/g, ""))) {
      tempErrors.phone = "Please enter a valid 10-digit Indian phone number";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!formData.service) {
      tempErrors.service = "Please select a service";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Simulate API submit delay (ready for production webhook / api route Integration)
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Reset form on success
      setIsSuccess(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });
    } catch (err) {
      setErrorMessage("Something went wrong. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-white dark:bg-primary-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl max-w-md mx-auto">
        <CheckCircle className="w-16 h-16 text-accent-500 mb-4 animate-bounce" />
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Enquiry Submitted!
        </h3>
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
          Thank you for reaching out to KM Business Solutions. One of our licensing and marketing experts will contact you within 24 hours.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold py-2.5 px-6 rounded-lg shadow transition-colors cursor-pointer"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white dark:bg-primary-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xl mx-auto w-full ${
        compact ? "p-5 max-w-sm" : "p-6 sm:p-8 max-w-lg"
      }`}
    >
      {!compact && (
        <div className="mb-6">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Get a Free Consultation
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
            Fill out the form below. Our team will get back to you shortly.
          </p>
        </div>
      )}

      {errorMessage && (
        <div className="mb-4 flex items-center gap-2 bg-red-50 dark:bg-red-950/35 border border-red-200 dark:border-red-900 p-3 rounded-lg text-red-600 dark:text-red-400 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="space-y-4">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
              errors.name
                ? "border-red-400 focus:ring-red-400"
                : "border-slate-200 dark:border-slate-800"
            }`}
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
            >
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
              className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                errors.phone
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
            >
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                errors.email
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 font-medium">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Service Dropdown */}
        <div>
          <label
            htmlFor="service"
            className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Service Requested *
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all cursor-pointer ${
              errors.service
                ? "border-red-400 focus:ring-red-400"
                : "border-slate-200 dark:border-slate-800"
            }`}
          >
            <option value="" disabled>
              Select a service...
            </option>
            {services.map((s) => (
              <option
                key={s.value}
                value={s.value}
                className="bg-white dark:bg-primary-900 text-slate-950 dark:text-white"
              >
                {s.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="text-red-500 text-xs mt-1 font-medium">
              {errors.service}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Your Message / Requirements
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={compact ? 3 : 4}
            placeholder="Tell us about your business or requirement..."
            className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full mt-6 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
