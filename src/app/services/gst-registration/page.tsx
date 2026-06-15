import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, FileText, CheckCircle2, ShieldAlert, ArrowLeft } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "GST Registration & Filing Services in Hyderabad",
  description:
    "Get your GST registration done quickly and stress-free. Professional GST filing, compliance, and advisory services for businesses and startups in Hyderabad by KM Business Solutions.",
  keywords: [
    "GST Registration Hyderabad",
    "GST Filing Malkajgiri",
    "GST Compliance Telangana",
    "New GST Application",
  ],
};

export default function GstRegistrationPage() {
  const documents = [
    "PAN Card of the Business / Proprietor",
    "Aadhaar Card of the Proprietor / Partners / Directors",
    "Passport-sized photograph of the primary applicant",
    "Proof of Business Address (Electricity bill, property tax receipt, or rent agreement with NOC)",
    "Bank Account Statement or cancelled cheque showing account details",
    "Partnership Deed or Certificate of Incorporation (if applicable)",
  ];

  const steps = [
    {
      title: "Document Submission",
      desc: "Provide us with your scanned documents securely via email, WhatsApp, or in person.",
    },
    {
      title: "Application Preparation",
      desc: "Our GST experts verify your paperwork, select correct HSN/SAC codes, and fill out Form GST REG-01.",
    },
    {
      title: "Portal Submission",
      desc: "We submit your application on the official GST portal and obtain the Application Reference Number (ARN).",
    },
    {
      title: "Approval & Certification",
      desc: "We track the application until approval, resolve any queries (clarifications) from the tax officer, and deliver your GSTIN certificate.",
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
              GST Registration & Filing Services
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Obtain your Goods and Services Tax (GST) registration within days. We provide end-to-end assistance, including structure advisory, document filing, error resolution, and monthly/quarterly GST return filings (GSTR-1, GSTR-3B).
            </p>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Why GST is mandatory */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-accent-500" />
                <span>When is GST Registration Mandatory?</span>
              </h2>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Service Providers</strong>: Annual aggregate turnover exceeds ₹20 Lakhs (₹10 Lakhs for special category states).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Goods Suppliers</strong>: Annual aggregate turnover exceeds ₹40 Lakhs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Inter-State Sales</strong>: Mandatory if you sell goods or services across state borders, regardless of turnover.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>E-commerce Sellers</strong>: Registration is mandatory for anyone listing goods on marketplaces like Amazon or Flipkart.</span>
                </li>
              </ul>
            </div>

            {/* Required Documents */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-500" />
                <span>Documents Required for GST Registration</span>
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
                Our GST Registration Process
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
                preselectedService="gst"
                serviceLabel="GST Registration & Filing"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
