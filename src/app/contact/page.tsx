import React from "react";
import { Metadata } from "next";
import { Phone, MapPin, Mail, Clock, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | KM Business Solutions Hyderabad",
  description:
    "Get in touch with KM Business Solutions in Hyderabad. Call +91 6281020418 or visit our office in Malkajgiri for GST filing, food licensing, trade/labour licences, and local SEO.",
  keywords: [
    "Contact KM Business Solutions",
    "Office Address Malkajgiri Hyderabad",
    "Phone Number Business Registration",
  ],
};

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      title: "Call / WhatsApp",
      details: "+91 6281020418",
      link: "tel:+916281020418",
    },
    {
      icon: <Mail className="w-6 h-6 text-accent-500" />,
      title: "Email Address",
      details: "contact@kmbusinesssolutions.in",
      link: "mailto:contact@kmbusinesssolutions.in",
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      title: "Office Location",
      details: "22-28, Santhoshima Nagar, Vinayak Nagar, Malkajgiri, Hyderabad - 500056, Telangana, India",
      link: "https://maps.google.com/?q=22-28,+Santhoshima+Nagar,+Vinayak+Nagar,+Malkajgiri,+Hyderabad+-+500056",
    },
  ];

  return (
    <div className="py-16 bg-neutral-background-light dark:bg-primary-950 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Get In Touch
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Have questions about GST filings, trade licenses, or local SEO? Reach out to our consultants today for a free consultation.
          </p>
        </div>

        {/* Contact Page Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-2xl flex gap-4 shadow-sm"
              >
                <div className="shrink-0 p-3.5 bg-slate-50 dark:bg-primary-900 rounded-xl h-fit">
                  {info.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-xs sm:text-sm text-primary-600 dark:text-primary-400 hover:underline mt-1 block font-semibold leading-relaxed"
                    >
                      {info.details}
                    </a>
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {info.details}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Business Hours */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent-500" />
                <span>Working Hours</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Monday to Saturday: 9:30 AM to 7:00 PM <br />
                Sunday: Closed
              </p>
            </div>

            {/* Trust badge card */}
            <div className="bg-primary-900 text-white p-6 rounded-2xl shadow-sm flex items-start gap-4">
              <ShieldCheck className="w-10 h-10 text-accent-400 shrink-0" />
              <div>
                <h4 className="font-bold text-sm sm:text-base">100% Confidential Consultation</h4>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  Your business credentials, documents, and data are treated with absolute safety. We never share customer files with third parties.
                </p>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>
    </div>
  );
}
