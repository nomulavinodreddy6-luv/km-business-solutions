import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Search, MapPin, Star, Share2, Megaphone, ArrowLeft, CheckCircle2 } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Digital Marketing Agency Services Hyderabad",
  description:
    "Grow your local business, retail store, or startup with local SEO, Google Business Profile optimization, review management, PPC ads, and door-to-door promotions.",
  keywords: [
    "Digital Marketing Agency Hyderabad",
    "Local SEO Malkajgiri",
    "Google Business Profile Optimization Hyderabad",
    "Lead Generation Services",
  ],
};

export default function DigitalMarketingPage() {
  const marketingServices = [
    {
      icon: <Search className="w-8 h-8 text-primary-500" />,
      title: "Search Engine Optimization (SEO)",
      desc: "Rank higher on Google search results for local queries. We optimize your website, build authority, and drive organic traffic.",
      link: "/services/seo",
    },
    {
      icon: <MapPin className="w-8 h-8 text-accent-500" />,
      title: "Google Business Profile Optimization",
      desc: "Rank in the Google Maps Local 3-Pack. We optimize your local listing to capture high-intent customers searching nearby.",
      link: "/services/google-business-profile",
    },
    {
      icon: <Star className="w-8 h-8 text-primary-500" />,
      title: "Google Reviews & Ratings Management",
      desc: "Increase user trust and search rankings by building, managing, and replying to genuine customer reviews ethically.",
    },
    {
      icon: <Megaphone className="w-8 h-8 text-accent-500" />,
      title: "Online Advertising (PPC & Meta Ads)",
      desc: "Launch hyper-targeted local campaigns on Google Search, Facebook, and Instagram to acquire leads instantly.",
    },
    {
      icon: <Share2 className="w-8 h-8 text-primary-500" />,
      title: "Door-to-Door Promotions",
      desc: "Complement your digital reach with physical promotions like brochure distributions and local activations in Hyderabad.",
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
              Growth Services
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight leading-tight">
              Local Digital Marketing Agency
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
              Unlock a steady flow of local leads, phone calls, and walk-in store customers. We specialize in digital marketing tailored for small businesses, restaurants, retail shops, and local service providers in Hyderabad.
            </p>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-10">
            {/* Services List */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                Our Digital Marketing Capabilities
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {marketingServices.map((srv, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-xl shadow-sm flex flex-col sm:flex-row gap-4 hover:border-primary-500/40 transition-colors duration-200"
                  >
                    <div className="shrink-0 p-3 bg-slate-100 dark:bg-slate-800 rounded-xl h-fit w-fit">
                      {srv.icon}
                    </div>
                    <div className="flex flex-col flex-grow">
                      <h3 className="font-bold text-slate-900 dark:text-white text-base">
                        {srv.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                        {srv.desc}
                      </p>
                      {srv.link && (
                        <Link
                          href={srv.link}
                          className="text-xs sm:text-sm text-primary-600 dark:text-primary-400 font-bold mt-3 hover:underline inline-flex items-center gap-1"
                        >
                          <span>Learn more about {srv.title.split(" (")[0]}</span>
                          <span>→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Local Marketing */}
            <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent-500" />
                <span>Why Local Marketing Matters for Your Business</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Over 80% of local searches on mobile phones result in an offline store visit or phone call within 24 hours. If your business doesn&apos;t rank on Google Maps or local searches, you are losing customers directly to competitors.
              </p>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Highest Conversion Rate</strong>: Local queries capture users who are ready to buy *now*.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Cost-Effective Reach</strong>: Focus ad-spends strictly within a 5-10 km radius of your shop.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span><strong>Brand Reputation</strong>: Genuine reviews establish immediate community trust.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Lead capture column */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <EnquiryForm
                preselectedService="marketing"
                serviceLabel="Digital Marketing Services"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
