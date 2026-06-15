import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | KM Business Solutions",
  description:
    "Privacy policy for KM Business Solutions. Read about how we collect, store, and protect your personal data, business documents, and registration details.",
  keywords: [
    "Privacy Policy KM Business Solutions",
    "Data Security Policy",
    "Telangana Consultancy Terms",
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 bg-neutral-background-light dark:bg-primary-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-2">
            Last updated: June 15, 2026
          </p>
        </div>

        {/* Legal content */}
        <div className="prose prose-slate dark:prose-invert max-w-none text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              1. Introduction
            </h2>
            <p>
              KM Business Solutions (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the website https://kmbusinesssolutions.vercel.app and provides business registration, licensing, compliance, and local digital marketing services. This page informs you of our policies regarding the collection, use, and disclosure of personal and commercial data when you use our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              2. Information We Collect
            </h2>
            <p>
              While using our services or filling out forms, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you, or to process government applications on your behalf. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Full Name and contact number</li>
              <li>Email address and business address</li>
              <li>Government IDs (Aadhaar Card, PAN Card, incorporation papers)</li>
              <li>Property ownership proof or rental agreements (for licensing applications)</li>
              <li>Bank account details (for GST registration verification)</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              3. Use of Your Information
            </h2>
            <p>
              We use the collected information for various purposes:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>To prepare and submit registration applications (GST, Trade Licence, Labour Licence, FSSAI) on government portals on your behalf.</li>
              <li>To provide customer support, answer enquiries, and send status updates.</li>
              <li>To manage and execute local digital marketing campaigns (SEO, Google Business Profile optimization).</li>
              <li>To detect, prevent, and address technical issues or fraudulent submissions.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              4. Data Security & Confidentiality
            </h2>
            <p>
              The security of your business and personal documents is of paramount importance to us. We store your digital assets securely and restrict access only to team members actively processing your applications. We do not sell, rent, or lease your files, documents, or contact details to third-party databases. Government registrations are submitted directly via official central/state portal channels.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              5. Changes to This Privacy Policy
            </h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;last updated&quot; date at the top. You are advised to review this page periodically for any changes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              6. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p className="font-bold text-slate-800 dark:text-slate-200">
              KM Business Solutions <br />
              Address: 22-28, Santhoshima Nagar, Vinayak Nagar, Malkajgiri, Hyderabad - 500056, Telangana, India <br />
              Phone: +91 6281020418 <br />
              Email: contact@kmbusinesssolutions.in
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}
