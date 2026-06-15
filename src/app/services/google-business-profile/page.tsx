import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin, CheckCircle2, ShieldAlert, Star } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Google Business Profile Optimization Hyderabad",
  description:
    "Rank #1 on Google Maps. Complete Google Business Profile optimization, local listing creation, reviews management, and local SEO services in Hyderabad by KM Business Solutions.",
  keywords: [
    "Google Business Profile Optimization Hyderabad",
    "Google My Business Consultant Malkajgiri",
    "Google Maps SEO Telangana",
    "GMB Optimization Services",
  ],
};

export default function GoogleBusinessProfilePage() {
  const strategies = [
    {
      title: "Category & Keyword Alignment",
      desc: "We select the correct primary and secondary business categories and inject high-intent local search terms in your description and services list.",
    },
    {
      title: "NAP Consistency Check",
      desc: "We audit and align your Name, Address, and Phone Number (NAP) across all public directory sites to build local search trust with Google.",
    },
    {
      title: "Review Strategy & Escalation",
      desc: "We implement QR codes and follow-up templates for your customers to collect genuine 5-star ratings, and set up professional automated review replies.",
    },
    {
      title: "Geotagged Photo Uploads",
      desc: "We optimize and upload geotagged images of your shop, services, and logo to demonstrate active operations in Hyderabad.",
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
              Google Business Profile (GBP) Optimization
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Appear at the top of local map searches in Hyderabad. We optimize your Google Business Profile (formerly Google My Business) listing to boost calls, store directions clicks, and website visits from searchers in your immediate area.
            </p>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Optimization Strategies */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                Our Map Ranking Strategy
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {strategies.map((strat, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-xl shadow-sm"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-accent-100 dark:bg-accent-950 text-accent-600 dark:text-accent-400 font-bold text-sm w-7 h-7 flex items-center justify-center rounded-lg">
                        {idx + 1}
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {strat.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {strat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Maps Ranking is Critical */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary-500 animate-bounce" />
                <span>Why Map Optimization is Essential</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Google Map Pack listings appear above standard search listings on mobile screens. Over 46% of all Google searches have a local intent, making maps optimization the single most important digital visibility pillar for brick-and-mortar storefronts.
              </p>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Instant Calls & Clicks</strong>: Direct dialling links and direction queries generated right inside search results.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Local Competitiveness</strong>: Outrank bigger national competitors who lack local optimization.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Zero Paid Ad Costs</strong>: Organic leads generated directly through Google&apos;s free ecosystem.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Lead capture column */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <EnquiryForm
                preselectedService="google-profile"
                serviceLabel="Google Business Profile Optimization"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
