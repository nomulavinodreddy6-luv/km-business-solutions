import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Scale, TrendingUp, ChevronRight, FileCheck, Landmark, ShieldCheck, MapPin, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Services | Business Registration & Marketing Hyderabad",
  description:
    "Explore our complete services: GST registration, Trade licence, Labour licence, FSSAI Food licence, local SEO, and Google Business Profile optimization in Hyderabad.",
  keywords: [
    "Business Services Hyderabad",
    "Company Registration Telangana",
    "Compliance Consultancy Hyderabad",
    "Digital Marketing Services",
  ],
};

export default function ServicesPage() {
  const complianceServices = [
    {
      icon: <Landmark className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      title: "GST Registration & Filing",
      desc: "Fast GST registrations and expert GSTR filings to keep your business fully tax-compliant.",
      path: "/services/gst-registration",
    },
    {
      icon: <Scale className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      title: "Trade Licence Application",
      desc: "Get your Municipal (GHMC) Trade Licence processed quickly for shops, hotels, and retail stores.",
      path: "/services/trade-licence",
    },
    {
      icon: <FileCheck className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      title: "Labour Licence Registration",
      desc: "Shop & Establishment registration in Telangana for commercial offices and retail outlets.",
      path: "/services/labour-licence",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary-600 dark:text-primary-400" />,
      title: "FSSAI Food Licence",
      desc: "Essential FSSAI licensing (Basic, State, or Central) for restaurants, cloud kitchens, and cafes.",
      path: "/services/fssai-food-licence",
    },
  ];

  const marketingServices = [
    {
      icon: <Search className="w-6 h-6 text-accent-600 dark:text-accent-400" />,
      title: "SEO Services",
      desc: "Rank higher on local searches, increase organic website traffic, and outshine your competitors.",
      path: "/services/seo",
    },
    {
      icon: <MapPin className="w-6 h-6 text-accent-600 dark:text-accent-400" />,
      title: "Google Business Profile Optimization",
      desc: "Dominate Google Maps local search queries and get more calls and foot traffic.",
      path: "/services/google-business-profile",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-accent-600 dark:text-accent-400" />,
      title: "Digital Marketing Services",
      desc: "Complete online presence management: reviews, online ads, and door-to-door promotions.",
      path: "/services/digital-marketing",
    },
  ];

  return (
    <div className="py-16 bg-neutral-background-light dark:bg-primary-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Our Business Solutions
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            From official registration and legal compliance to digital growth and marketing campaigns, KM Business Solutions provides the end-to-end expertise your business needs.
          </p>
        </div>

        {/* Section 1: Compliance */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="p-2 bg-primary-100 dark:bg-primary-900/40 rounded-lg">
              <Scale className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Business Registration & Licensing
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceServices.map((srv, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-slate-50 dark:bg-primary-900 w-fit rounded-xl mb-4">
                    {srv.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {srv.desc}
                  </p>
                </div>
                <Link
                  href={srv.path}
                  className="text-xs sm:text-sm font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:underline mt-2 cursor-pointer"
                >
                  <span>Learn details</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Marketing */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="p-2 bg-accent-100 dark:bg-accent-950 rounded-lg">
              <TrendingUp className="w-6 h-6 text-accent-600 dark:text-accent-400" />
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Digital Marketing & Growth
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketingServices.map((srv, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-slate-50 dark:bg-primary-900 w-fit rounded-xl mb-4">
                    {srv.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {srv.desc}
                  </p>
                </div>
                <Link
                  href={srv.path}
                  className="text-xs sm:text-sm font-bold text-accent-600 dark:text-accent-400 flex items-center gap-1 hover:underline mt-2 cursor-pointer"
                >
                  <span>Learn details</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
