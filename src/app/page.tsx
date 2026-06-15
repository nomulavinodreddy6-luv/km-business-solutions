"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Scale,
  TrendingUp,
  Award,
  Zap,
  Coins,
  ShieldCheck,
  CheckCircle,
  Phone,
  MessageCircle,
  ChevronRight,
  Star,
  Users,
  MapPin,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import InteractiveFaq from "@/components/InteractiveFaq";

export default function HomePage() {
  const services = [
    {
      icon: <Scale className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      title: "GST Registration & Filing",
      desc: "Fast GST registrations and monthly return filings (GSTR-1 & 3B) handled by expert consultants.",
      path: "/services/gst-registration",
    },
    {
      icon: <Award className="w-8 h-8 text-accent-500" />,
      title: "GHMC Trade Licence",
      desc: "Get your Municipal (GHMC) Trade Licence applied or renewed without the municipal office hassle.",
      path: "/services/trade-licence",
    },
    {
      icon: <Users className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      title: "Labour Licence Registration",
      desc: "Register your shop, office, or startup under the Telangana Shop & Establishment Act quickly.",
      path: "/services/labour-licence",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent-500" />,
      title: "FSSAI Food Licence",
      desc: "FSSAI Registration (Basic, State, or Central) for cloud kitchens, restaurants, cafes, and food shops.",
      path: "/services/fssai-food-licence",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400" />,
      title: "Local SEO Services",
      desc: "Rank higher on Google search results for queries in Hyderabad to capture organic buyer leads.",
      path: "/services/seo",
    },
    {
      icon: <MapPin className="w-8 h-8 text-accent-500" />,
      title: "Google Business Profile Opt.",
      desc: "Appear in the Google Maps Local 3-Pack. We optimize your maps page for massive local traffic.",
      path: "/services/google-business-profile",
    },
  ];

  const benefits = [
    "Zero office visits required - everything is processed online",
    "Avoid penalties & legal notices with timely compliance updates",
    "Affordable packages tailored for small shops and local startups",
    "Active WhatsApp/SMS updates on application progress",
    "Rank on Google Maps & search results to out-compete rivals",
  ];

  const steps = [
    {
      title: "Free Consultation",
      desc: "Call us or submit your enquiry online. We discuss your business needs and suggest the correct licensing structure.",
    },
    {
      title: "Document Submission",
      desc: "Provide Aadhaar, PAN, and rent/lease papers securely via WhatsApp or email. Our team double-checks all details.",
    },
    {
      title: "Online Filing",
      desc: "We fill out the government applications and manage queries from municipal, labour, or tax officers on your behalf.",
    },
    {
      title: "Certificate Delivery",
      desc: "Once approved, we send you your official digital certificates. Ready for your shop wall or bank verification!",
    },
  ];

  const testimonials = [
    {
      quote:
        "KM Business Solutions helped us get our FSSAI state licence and GHMC trade licence in Malkajgiri for our restaurant. The process was extremely fast and they handled all officer queries. Highly recommended!",
      author: "Ravi Teja",
      role: "Owner, Spice Route Restaurant",
      rating: 5,
    },
    {
      quote:
        "Our Google Business Profile was not showing up on maps. After KM's optimization, we rank #1 in Malkajgiri for 'clothing store near me'. Our walk-in customers have doubled. Excellent local marketing service!",
      author: "Srilatha K.",
      role: "Proprietor, Fashion Hub Boutique",
      rating: 5,
    },
    {
      quote:
        "I was worried about starting my firm. They did my GST registration, set up monthly filings, and obtained our labour licence. Very professional and pricing is transparent.",
      author: "Aditya N.",
      role: "Founder, Zenith IT Solutions",
      rating: 5,
    },
  ];

  const homeFaqs = [
    {
      question: "Which licensing registrations does my new business need?",
      answer:
        "Generally, a retail store or shop needs a GHMC Trade Licence and a Labour Licence (Shop & Establishment registration). If you deal with food products (preparation, cloud kitchen, café), an FSSAI Food Licence is mandatory. If your annual turnover exceeds ₹20 Lakhs (for services) or ₹40 Lakhs (for goods), or if you sell online, you also require a GST registration. We can advise you on the exact mix during our free call.",
    },
    {
      question: "Do I have to visit your office to submit my documents?",
      answer:
        "No! You can submit all required documents (scans or clear photos of PAN, Aadhaar, rental agreements, etc.) online via WhatsApp or email. We will review them, prepare the applications, submit them, and send the final certificates back to you electronically. This saves you valuable travel and wait time.",
    },
    {
      question: "How long does the GST registration process take?",
      answer:
        "Once we submit the verified application on the GST portal, it generally takes 3 to 7 working days for the tax department to approve the GSTIN certificate. If the officer raises a query (clarification), it might take an additional 3 to 5 days, which we handle completely at no extra charge.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-navy-950 text-white pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(14,165,233,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
              <span className="inline-flex items-center gap-2 bg-accent-500/25 border border-accent-500/40 text-accent-400 text-xs sm:text-sm font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full w-fit">
                <ShieldCheck className="w-4.5 h-4.5" />
                Trusted Business Consultants in Hyderabad
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight sm:leading-none">
                Start & Grow Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
                  Business Compliance-Free
                </span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Get your GST registration, GHMC Trade Licence, Labour Licence, and FSSAI Food Licence without official visits. Boost your local customers with Google Maps SEO and Local SEO services.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/contact"
                  className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg transition-all text-center text-sm sm:text-base"
                >
                  Get Free Consultation
                </Link>
                <a
                  href="tel:+916281020418"
                  className="inline-flex items-center justify-center gap-2 border border-slate-700 bg-primary-900/40 hover:bg-primary-900/80 text-white font-bold py-3.5 px-8 rounded-xl transition-all text-sm sm:text-base"
                >
                  <Phone className="w-5 h-5 text-accent-400" />
                  <span>Call +91 6281020418</span>
                </a>
              </div>
            </div>

            {/* Right Form Component */}
            <div className="lg:col-span-5 w-full">
              <ContactForm compact />
            </div>

          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="py-16 sm:py-20 bg-white dark:bg-primary-900/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
            Who We Are
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-snug">
            Your Local Compliance & Marketing Partner
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Based in Malkajgiri, **KM Business Solutions** specializes in helping small business owners, restaurants, retail shops, and startups navigate legal compliance and digital growth. We simplify government registration procedures while deploying high-impact local SEO and digital ads to grow your customer base.
          </p>
        </div>
      </section>

      {/* 3. Services Overview Grid */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-primary-900/20 border-y border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
              Comprehensive Services
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight">
              Registrations & Digital Marketing
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-3">
              One-stop solutions to handle your paperwork and drive high-intent local buyers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-primary-900/30 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900/60 w-fit rounded-xl mb-4">
                    {srv.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {srv.desc}
                  </p>
                </div>
                <Link
                  href={srv.path}
                  className="text-xs sm:text-sm font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1 hover:underline mt-2 cursor-pointer w-fit"
                >
                  <span>Learn more</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm py-3 px-6 rounded-lg shadow transition-colors cursor-pointer"
            >
              <span>Explore All Services</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Benefits Section */}
      <section className="py-16 sm:py-20 bg-white dark:bg-primary-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                Why Choose Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight">
                Save Time. Avoid Penalties. Grow Organic Leads.
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-4 leading-relaxed">
                KM Business Solutions stands out by bridging the gap between legal startup registration and customer acquisition. We ensure you start legally and market digitally from a single expert dashboard.
              </p>
            </div>
            <div className="space-y-4">
              {benefits.map((b, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-slate-50 dark:bg-primary-900/20 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40"
                >
                  <CheckCircle className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-semibold leading-normal">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Process Section */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-primary-900/10 border-y border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
              Work Flow
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight">
              4 Simple Steps to Get Compliant
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((st, idx) => (
              <div key={idx} className="relative bg-white dark:bg-primary-900/30 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm">
                <div className="bg-primary-600 text-white font-extrabold rounded-xl w-10 h-10 flex items-center justify-center shadow-md text-base mb-4">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  {st.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-16 sm:py-20 bg-white dark:bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
              Client Feedback
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight">
              What Local Businesses Say About Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-primary-900/20 border border-slate-200/40 dark:border-slate-800/80 p-6 rounded-2xl shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed italic mb-6">
                    &quot;{t.quote}&quot;
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    {t.author}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions accordion */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-primary-900/10 border-y border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight">
              Common Registration & SEO Queries
            </h2>
          </div>

          <InteractiveFaq faqs={homeFaqs} />
          
          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="text-xs sm:text-sm font-bold text-primary-600 dark:text-primary-400 hover:underline cursor-pointer"
            >
              Have more questions? Read our full FAQ catalog →
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Call To Action section */}
      <section className="py-12 bg-white dark:bg-primary-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-900 to-navy-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(16,185,129,0.1),transparent)]" />
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4 relative z-10">
              Ready to Get Started with Your Business?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto mb-8 relative z-10 leading-relaxed">
              Don&apos;t delay your setup or risk tax penalties. Talk to our compliance and marketing experts in Malkajgiri today and get your registration done quickly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <Link
                href="/contact"
                className="bg-accent-500 hover:bg-accent-600 text-white font-bold py-3 px-8 rounded-xl shadow transition-colors cursor-pointer w-full sm:w-auto text-sm sm:text-base"
              >
                Send Enquiry Online
              </Link>
              <a
                href="https://wa.me/916281020418?text=Hello%20KM%20Business%20Solutions%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services%20regarding%20GST%20Registration%2C%20Trade%20Licence%2C%20Labour%20Licence%2C%20FSSAI%20Licence%20and%20Digital%20Marketing.%20Please%20contact%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition-all cursor-pointer w-full sm:w-auto text-sm sm:text-base shadow-sm"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-primary-900/20 border-t border-slate-100 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-primary-600 dark:text-primary-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                Visit Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Our Office in Hyderabad
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                If you prefer to submit documents in person, you can visit our consultation office.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-3.5">
                  <MapPin className="w-5.5 h-5.5 text-accent-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">Office Address</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mt-1">
                      22-28, Santhoshima Nagar, Vinayak Nagar, Malkajgiri, Hyderabad - 500056, Telangana, India
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3.5">
                  <Phone className="w-5.5 h-5.5 text-accent-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">Phone Consultation</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mt-1">
                      +91 6281020418
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 w-full">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
