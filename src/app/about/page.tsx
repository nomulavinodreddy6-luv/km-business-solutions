import React from "react";
import { Metadata } from "next";
import { ShieldCheck, Compass, HeartHandshake, Eye } from "lucide-react";
import TrustBadges from "@/components/TrustBadges";

export const metadata: Metadata = {
  title: "About Us | KM Business Solutions Hyderabad",
  description:
    "Learn about KM Business Solutions, Malkajgiri, Hyderabad. We specialize in FSSAI food licensing, GST filing, trade licences, labour department registration, and local SEO.",
  keywords: [
    "About KM Business Solutions",
    "Business Consultants Hyderabad",
    "Local Licensing Advisors Malkajgiri",
  ],
};

export default function AboutPage() {
  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      title: "Unyielding Integrity",
      desc: "We adhere strictly to local compliance guidelines, ensuring your business documents are audit-ready and legally flawless.",
    },
    {
      icon: <Compass className="w-8 h-8 text-accent-500" />,
      title: "Client-First Transparency",
      desc: "No hidden charges, no fake promises. You will get clear quotes, timeline updates, and expert guidance on every project.",
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      title: "Reliable Support",
      desc: "Need queries resolved? We are just a phone call or WhatsApp message away. We offer proactive support at every stage.",
    },
    {
      icon: <Eye className="w-8 h-8 text-accent-500" />,
      title: "Growth Vision",
      desc: "We don't just register your shop. We guide you on ranking it on search results and Google Maps to bring in recurring clients.",
    },
  ];

  return (
    <div className="py-16 bg-neutral-background-light dark:bg-primary-950 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-4 leading-tight">
            About KM Business Solutions
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Based in Malkajgiri, Hyderabad, we are a single-point destination for local businesses, shops, and startups seeking professional compliance licensing and targeted digital marketing services.
          </p>
        </div>

        {/* Corporate Profile Card */}
        <div className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 rounded-2xl p-6 sm:p-10 mb-16 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Simplifying Registrations, Amplifying Growth
          </h2>
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              Starting a business in India can be daunting. From GST portals to municipal offices, compliance requirements involve complex document submissions, code selections, and coordination with departments. KM Business Solutions was founded to take the weight of licensing off your shoulders. We specialize in GST Registration & return filing, GHMC Trade Licences, Telangana Labour Department registrations, and FSSAI Food Safety licences.
            </p>
            <p>
              But we don&apos;t stop at registration. A business needs visibility to survive. Once your compliance is in place, our digital marketing team steps in. We optimize your Google Business Profile, implement Local SEO tactics to rank your shop in your neighborhood, configure targeted online advertising, and run door-to-door physical promotions.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-10">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-primary-900/10 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-2xl flex gap-4 shadow-sm"
              >
                <div className="shrink-0 p-3 bg-slate-50 dark:bg-primary-900 rounded-xl h-fit">
                  {v.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <TrustBadges />
    </div>
  );
}
