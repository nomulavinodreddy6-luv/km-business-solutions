import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Search, CheckCircle2, ShieldCheck, BarChart4 } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "SEO Services for Small Businesses Hyderabad",
  description:
    "Professional SEO services in Hyderabad. Scale your organic rankings, target local search terms, build brand authority, and boost website traffic with KM Business Solutions.",
  keywords: [
    "SEO Services Hyderabad",
    "Local SEO Agency Malkajgiri",
    "On-page SEO Hyderabad",
    "Search Engine Optimization Experts",
  ],
};

export default function SeoServicesPage() {
  const pillars = [
    {
      title: "Local Keyword Research",
      desc: "We target search terms that local customers use (e.g., 'best restaurant near me', 'GST consultant in Malkajgiri') to drive high-converting traffic.",
    },
    {
      title: "On-Page SEO Optimization",
      desc: "We optimize title tags, headings, image alt text, page loading speeds, and internal link structures for superior Google indexing.",
    },
    {
      title: "Local Citations & Directory Listings",
      desc: "We list your business across trusted directories like JustDial, Sulekha, and Indian Yellow Pages, keeping NAP details (Name, Address, Phone) 100% consistent.",
    },
    {
      title: "Google Analytics & Monthly Reporting",
      desc: "No vanity metrics. We provide clear, transparent monthly reports detailing keyword rank climbs, organic traffic, and phone call clicks.",
    },
  ];

  return (
    <div className="py-12 bg-neutral-background-light dark:bg-primary-950 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb / Back Link */}
        <div className="mb-6">
          <Link
            href="/services/digital-marketing"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Digital Marketing
          </Link>
        </div>

        {/* Hero Section */}
        <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 sm:p-10 mb-10 shadow-sm">
          <div className="max-w-3xl">
            <span className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Growth Services
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight leading-tight">
              Search Engine Optimization (SEO)
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Achieve page-one visibility on Google. Our search engine optimization services focus on driving qualified organic traffic to your website, increasing calls, and boosting commercial leads without expensive paid ads.
            </p>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* SEO Strategy Pillars */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                Our Four-Pillar Local SEO Strategy
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pillars.map((pil, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-xl shadow-sm"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-primary-100 dark:bg-primary-900/60 text-primary-600 dark:text-primary-400 font-bold text-sm w-7 h-7 flex items-center justify-center rounded-lg">
                        {idx + 1}
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {pil.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {pil.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why invest in SEO */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <BarChart4 className="w-5 h-5 text-accent-500" />
                <span>The Benefits of Long-Term SEO</span>
              </h2>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Compounding Return on Investment</strong>: Unlike paid ads, organic traffic keeps flowing even after the optimization campaigns end.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Build Authority</strong>: Ranking #1 on Google instantly communicates to buyers that you are the market leader.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Enhanced User Experience</strong>: SEO targets site loading speeds, design flow, and mobile rendering, making your website a joy to browse.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Lead capture column */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <EnquiryForm
                preselectedService="seo"
                serviceLabel="Search Engine Optimization"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
