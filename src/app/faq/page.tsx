import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import InteractiveFaq from "@/components/InteractiveFaq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | KM Business Solutions",
  description:
    "Find answers to common questions regarding GST registration, FSSAI food licensing, GHMC trade licences, labour licence, and local SEO services in Hyderabad.",
  keywords: [
    "FAQ GST Registration Hyderabad",
    "FSSAI License FAQ",
    "Trade Licence renewal queries",
  ],
};

export default function FaqPage() {
  const faqs = [
    {
      question: "What is the turnover limit for mandatory GST registration?",
      answer:
        "For service providers in Telangana, GST registration is mandatory if your annual aggregate turnover exceeds ₹20 Lakhs. For businesses supplying goods, the threshold is ₹40 Lakhs. However, if you conduct inter-state sales (selling outside Telangana) or sell products online through platforms like Amazon, Flipkart, or your own e-commerce website, GST registration is mandatory from day one, regardless of your turnover.",
    },
    {
      question: "How long does it take to get an FSSAI Food Licence?",
      answer:
        "The duration depends on the type of certificate: a Basic FSSAI registration is usually processed and approved within 7 to 10 working days. State and Central Licences involve a more rigorous audit, document vetting, and potential inspection by food safety officers, taking anywhere between 30 to 45 working days.",
    },
    {
      question: "Do you handle Trade Licence renewals, or only new applications?",
      answer:
        "We handle both new applications and annual renewals of GHMC Trade Licences. We track your renewal cycles, calculate the renewal fee based on your commercial area and activity, submit the documentation on the GHMC portal, and deliver the renewed licence certificate. It is recommended to renew before the annual deadline to avoid 50% penalty charges.",
    },
    {
      question: "What is the difference between a Trade Licence and a Labour Licence?",
      answer:
        "A Municipal Trade Licence (from GHMC in Hyderabad) is permission granted by the local municipal body to conduct a specific commercial trade at a physical premises (ensuring the business doesn't harm neighbors or public health). A Labour Licence (Shop & Establishment registration from the Telangana Labour Department) regulates working hours, employee records, holidays, and worker rights. Most businesses need both.",
    },
    {
      question: "How does Local SEO help my physical shop or restaurant?",
      answer:
        "Local SEO optimizes your online presence so local searchers find you. When someone in Malkajgiri searches 'restaurants near me' or 'grocery store in Malkajgiri', Google displays the 'Local 3-Pack' (three map locations). By optimizing your Google Business Profile and local keywords, we help place your business in that top 3 list, leading to immediate calls, directions requests, and physical walk-ins.",
    },
    {
      question: "What is the onboarding process to start working with KM Business Solutions?",
      answer:
        "Simply contact us via phone (+91 6281020418), WhatsApp, or our website enquiry form. Our consultant will discuss your business requirements, request scans of the necessary documents (Aadhaar, PAN, rental papers), draft the applications, and handle the submissions. We keep you updated at every step until your certificates are approved and delivered.",
    },
  ];

  return (
    <div className="py-16 bg-neutral-background-light dark:bg-primary-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Help Center
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-4 leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Have questions about business registrations, compliance, or local marketing? We have compiled responses to help you understand your legal and marketing options.
          </p>
        </div>

        {/* Accordions */}
        <div className="mb-16">
          <InteractiveFaq faqs={faqs} />
        </div>

        {/* CTA Link */}
        <div className="text-center bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-8 rounded-2xl max-w-2xl mx-auto shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-6 leading-relaxed">
            If your query isn&apos;t covered here, our expert team is ready to assist you. Contact us directly for personalized compliance advice.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm py-2.5 px-6 rounded-lg shadow-sm transition-colors cursor-pointer w-full sm:w-auto text-center"
            >
              Contact Us Online
            </Link>
            <a
              href="tel:+916281020418"
              className="border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-primary-900/40 font-bold text-sm py-2.5 px-6 rounded-lg transition-colors w-full sm:w-auto text-center cursor-pointer"
            >
              Call +91 6281020418
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
