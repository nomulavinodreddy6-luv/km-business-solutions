import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, FileText, CheckCircle2, ShieldAlert, ArrowLeft } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "FSSAI Food Licence Registration Hyderabad - KM Business Solutions",
  description:
    "Get your FSSAI Food Licence (Registration, State, or Central) fast. Complete compliance assistance for restaurants, cafes, cloud kitchens, and grocery stores in Hyderabad.",
  keywords: [
    "FSSAI Food Licence Hyderabad",
    "FSSAI Registration Malkajgiri",
    "Food Safety License Telangana",
    "Cloud Kitchen FSSAI License",
  ],
};

export default function FssaiFoodLicencePage() {
  const documents = [
    "Passport-sized photograph of the applicant/proprietor",
    "Aadhaar Card or PAN Card of the business owner",
    "Proof of Business Location (Rent agreement or utility bill)",
    "List of Food Categories intended for manufacture or sale",
    "Blueprint/Layout of the processing area (for State & Central licences)",
    "List of equipment and machinery installed (for State & Central licences)",
    "Water Test Report & NOC from local municipality (for State & Central licences)",
  ];

  const categories = [
    {
      title: "FSSAI Basic Registration",
      desc: "For small food businesses, retailers, and startups with an annual turnover of up to ₹12 Lakhs.",
    },
    {
      title: "FSSAI State Licence",
      desc: "For medium-sized food processors, distributors, caterers, and restaurants with turnover between ₹12 Lakhs and ₹20 Crores.",
    },
    {
      title: "FSSAI Central Licence",
      desc: "For large manufacturers, importers, exporters, and businesses operating across multiple states with turnover exceeding ₹20 Crores.",
    },
  ];

  const steps = [
    {
      title: "Eligibility Check",
      desc: "We analyze your annual turnover and nature of business to determine whether you need a Basic Registration, State License, or Central License.",
    },
    {
      title: "FoSCoS Application Draft",
      desc: "We create an account on the Food Safety Compliance System (FoSCoS), fill out Form A or Form B, and upload required technical documents.",
    },
    {
      title: "Department Coordination",
      desc: "We track the application, communicate with food safety officers, and handle any requests for inspection or clarification.",
    },
    {
      title: "Licence Generation",
      desc: "The 14-digit FSSAI registration number and official certificate are generated. We deliver the digital certificate for you to display at your premises.",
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
              FSSAI Food Licence Registration
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Obtain your 14-digit FSSAI registration/licence from the Food Safety and Standards Authority of India (FSSAI). It is legally mandatory for any business dealing with food products—including preparation, packaging, retailing, wholesaling, importing, or distribution—to display a valid FSSAI certificate.
            </p>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Categories */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-accent-500" />
                <span>Types of FSSAI Food Licences</span>
              </h2>
              <div className="space-y-4">
                {categories.map((cat, idx) => (
                  <div key={idx} className="border-l-4 border-accent-500 pl-4 py-1">
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {cat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-500" />
                <span>Documents Required for FSSAI Licence</span>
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
                Our FSSAI Registration Process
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
                preselectedService="fssai"
                serviceLabel="FSSAI Food Licence"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
