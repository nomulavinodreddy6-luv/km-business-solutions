import Link from "next/link";
import { Phone, MapPin, Mail, Clock, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-slate-300 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Company Profile */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                KM Business Solutions
              </span>
              <span className="text-xs font-semibold tracking-wider text-accent-400 uppercase">
                Registration & Compliance
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Hyderabad&apos;s leading consultancy for reliable business registration, GST filing, food licensing, and local digital marketing services. We help businesses scale from startup to success.
            </p>
            <div className="flex items-center gap-2 text-sm text-accent-400 font-semibold bg-primary-900/50 p-3 rounded-lg border border-primary-800/30 w-fit">
              <ShieldCheck className="w-5 h-5" />
              <span>100% Secure & Compliant</span>
            </div>
          </div>

          {/* Column 2: Licensing & Registration */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide">
              Licensing & Registration
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/gst-registration"
                  className="hover:text-primary-400 transition-colors"
                >
                  GST Registration & Filing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/trade-licence"
                  className="hover:text-primary-400 transition-colors"
                >
                  Trade Licence Application
                </Link>
              </li>
              <li>
                <Link
                  href="/services/labour-licence"
                  className="hover:text-primary-400 transition-colors"
                >
                  Labour Licence (Telangana)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/fssai-food-licence"
                  className="hover:text-primary-400 transition-colors"
                >
                  FSSAI Food Licence
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Growth & Marketing */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 tracking-wide">
              Digital Marketing
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/digital-marketing"
                  className="hover:text-primary-400 transition-colors"
                >
                  Digital Marketing Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/seo"
                  className="hover:text-primary-400 transition-colors"
                >
                  Local SEO Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/google-business-profile"
                  className="hover:text-primary-400 transition-colors"
                >
                  Google Business Profile Opt.
                </Link>
              </li>
              <li>
                <span className="text-slate-500 cursor-not-allowed">
                  Online Ads & Promotions
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Reach Us */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-white font-bold text-base tracking-wide">
              Contact Details
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?q=22-28,+Santhoshima+Nagar,+Vinayak+Nagar,+Malkajgiri,+Hyderabad+-+500056"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400 transition-colors leading-relaxed"
                >
                  22-28, Santhoshima Nagar, Vinayak Nagar, Malkajgiri, Hyderabad - 500056, Telangana, India
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-500 shrink-0" />
                <a
                  href="tel:+916281020418"
                  className="hover:text-primary-400 transition-colors font-semibold"
                >
                  +91 6281020418
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-500 shrink-0" />
                <a
                  href="mailto:contact@kmbusinesssolutions.in"
                  className="hover:text-primary-400 transition-colors"
                >
                  contact@kmbusinesssolutions.in
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Clock className="w-5 h-5 text-accent-500 shrink-0" />
                <span>Mon - Sat: 9:30 AM - 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-800 my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} KM Business Solutions. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link
              href="/privacy-policy"
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
