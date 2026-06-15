import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, FileText, CheckCircle2, ShieldAlert, ArrowLeft } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Trade Licence Registration in Hyderabad - KM Business Solutions",
  description:
    "Apply for a Municipal Trade Licence in Hyderabad. Expert guidance on document preparation, GHMC submission, and renewal services for retail, food, and manufacturing units.",
  keywords: [
    "Trade Licence Hyderabad",
    "GHMC Trade Licence Malkajgiri",
    "Commercial License Telangana",
    "Trade Licence Renewal",
  ],
};

export default function TradeLicencePage() {
  const documents = [
    "Legal Property Ownership Document or Rent/Lease Agreement",
    "Latest Property Tax Receipt paid to GHMC/local body",
    "NOC (No Objection Certificate) from neighbors/landlord",
    "ID Proof (Aadhaar Card/Voter ID) & Address Proof of the applicant",
    "Partnership Deed / Certificate of Incorporation (for companies)",
    "NOC from Fire/Pollution Control Board (for restaurants, factories, hazard-prone units)",
  ];

  const steps = [
    {
      title: "Property & Business Assessment",
      desc: "We review your business nature, location category, and structural area to determine the applicable GHMC trade licence fees.",
    },
    {
      title: "Document Compilation",
      desc: "Our team drafts the application form, registers on the online portal, and uploads all valid documents in the correct dimensions.",
    },
    {
      title: "Application Audit",
      desc: "GHMC officials review the application. If needed, a field inspector visits the premises to check compliance and security measures.",
    },
    {
      title: "Licence Issuance",
      desc: "Once verified, the licence certificate is generated online. We download it and hand over the official document to you.",
    },
  ];

  return (
    <div className="py-12 bg-neutral-background-light dark:bg-primary-950 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back Link */}
        <div className="mb-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>
        </div>

        {/* Hero Section */}
        <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 sm:p-10 mb-10 shadow-sm">
          <div className="max-w-3xl">
            <span className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Compliance Services
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight leading-tight">
              Trade Licence Registration & Renewal
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Every shop, restaurant, commercial outlet, and manufacturing business in Hyderabad is legally required to obtain a Trade Licence from the Greater Hyderabad Municipal Corporation (GHMC) or relevant municipal body before beginning operations. Running a business without one can lead to high penalties and closure orders.
            </p>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Importance */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-accent-500" />
                <span>Who Needs a Trade Licence?</span>
              </h2>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Retail Outlets & Shops</strong>: Grocery shops, apparel stores, hardware shops, salons, and electronics outlets.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Food Establishments</strong>: Restaurants, cafes, hotels, food stalls, bakeries, and cloud kitchens.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Manufacturing Units & Godowns</strong>: Factories, storage godowns, repair shops, and small industrial workshops.</span>
                </li>
              </ul>
            </div>

            {/* Required Documents */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-500" />
                <span>Documents Needed for Municipal Trade Licence</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {documents.map((doc, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start bg-slate-50 dark:bg-primary-900/20 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800/40">
                    <span className="font-bold text-primary-600 dark:text-primary-400 shrink-0 text-xs sm:text-sm">0{idx + 1}.</span>
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-normal">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Steps Section */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                Our Trade Licence Process
              </h2>
              <div className="space-y-6">
                {steps.map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="bg-primary-600 text-white font-bold rounded-xl w-8 h-8 flex items-center justify-center shrink-0 shadow-md">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lead capture column */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <EnquiryForm
                preselectedService="trade-licence"
                serviceLabel="Trade Licence Application"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
