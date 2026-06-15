import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, FileText, CheckCircle2, ShieldAlert, ArrowLeft } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Labour Licence & Shop Registration Telangana - KM Business Solutions",
  description:
    "Obtain a Labour Licence or Shop & Establishment registration for your business in Telangana. Quick, compliant online process with professional advisory support.",
  keywords: [
    "Labour Licence Telangana",
    "Shop and Establishment Registration Hyderabad",
    "Telangana Labour Department Registration",
    "Shop Act License",
  ],
};

export default function LabourLicencePage() {
  const documents = [
    "Aadhaar Card of the Owner / Partner / Director",
    "PAN Card of the Proprietor / Firm / Company",
    "Rental Agreement or Property Deed of the commercial unit",
    "NOC (No Objection Certificate) from the owner (if rented)",
    "Photograph of the Shop Front displaying the main Signboard",
    "Details of Employees (Names, designations, joining dates, salaries)",
  ];

  const steps = [
    {
      title: "Category Selection",
      desc: "We determine the appropriate registration type based on your employee count and shop classification under the Telangana Shop & Establishment Act.",
    },
    {
      title: "Signboard Verification",
      desc: "We verify that your signboard photo matches local compliance formats (incorporating regional languages if required).",
    },
    {
      title: "Portal Submission",
      desc: "Our team drafts and uploads the details on the Telangana Labour Department portal, resolving any application queries.",
    },
    {
      title: "Approval & Delivery",
      desc: "The department approves your registration certificate. We download the official digitally-signed copy and deliver it to you.",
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
              Labour Licence & Shop Registration
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Register your commercial establishment under the Telangana Shops and Establishments Act. Commonly referred to as a Labour Licence or Shop Act Licence, it is a mandatory license for commercial establishments, offices, hotels, warehouses, and shops operating in Telangana.
            </p>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Regulatory Context */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-accent-500" />
                <span>Why is Shop Act Registration Required?</span>
              </h2>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Legal Recognition</strong>: It serves as a vital proof of existence for shops, offices, and trading firms.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Bank Account Opening</strong>: Most commercial banks require a Shop Act registration certificate to open a current account.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Government Audits</strong>: Helps avoid penal actions during inspections by the Telangana Labour Inspector.</span>
                </li>
              </ul>
            </div>

            {/* Required Documents */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-500" />
                <span>Documents Needed for Labour Licence</span>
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
                Our Registration Process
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
                preselectedService="labour-licence"
                serviceLabel="Labour Licence Registration"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
