"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  {
    label: "Services",
    path: "/services",
    dropdown: [
      { label: "GST Registration", path: "/services/gst-registration" },
      { label: "Trade Licence", path: "/services/trade-licence" },
      { label: "Labour Licence", path: "/services/labour-licence" },
      { label: "FSSAI Food Licence", path: "/services/fssai-food-licence" },
      { label: "Digital Marketing", path: "/services/digital-marketing" },
      { label: "SEO Services", path: "/services/seo" },
      { label: "Google Business Profile", path: "/services/google-business-profile" },
    ],
  },
  { label: "FAQ", path: "/faq" },
  { label: "Contact Us", path: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-md py-3 dark:dark-glass"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link href="/" className="flex flex-col">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-primary-800 dark:text-white">
              KM Business Solutions
            </span>
            <span className="text-xs font-semibold tracking-wider text-accent-600 dark:text-accent-400 uppercase -mt-0.5">
              Registration & Marketing Agency
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="relative group">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className={`flex items-center gap-1 font-semibold text-sm transition-colors hover:text-primary-500 cursor-pointer ${
                        isActive(item.path)
                          ? "text-primary-600 dark:text-primary-400"
                          : "text-primary-900 dark:text-slate-300"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    </button>
                    {/* Desktop Dropdown */}
                    <div className="absolute left-0 mt-2 w-64 rounded-xl bg-white dark:bg-primary-900 border border-slate-100 dark:border-slate-800 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.path}
                          className={`block px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-primary-800/50 hover:text-primary-500 transition-colors ${
                            pathname === subItem.path
                              ? "text-primary-600 dark:text-primary-400 font-medium"
                              : "text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.path}
                    className={`font-semibold text-sm transition-colors hover:text-primary-500 ${
                      isActive(item.path)
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-primary-900 dark:text-slate-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+916281020418"
              className="flex items-center gap-2 text-sm font-semibold text-primary-900 dark:text-slate-300 hover:text-primary-600 transition-colors"
            >
              <Phone className="w-4 h-4 text-accent-500" />
              <span>+91 6281020418</span>
            </a>
            <Link
              href="/contact"
              className="pulse-blue-btn bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-md hover:shadow-lg transition-all"
            >
              Get Free Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-primary-900 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-primary-800/50 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass dark:dark-glass shadow-lg border-t border-slate-100 dark:border-slate-800 py-4 px-4 sm:px-6">
          <nav className="flex flex-col space-y-4">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className={`flex items-center justify-between font-semibold text-base py-1 ${
                        isActive(item.path)
                          ? "text-primary-600 dark:text-primary-400"
                          : "text-primary-900 dark:text-slate-300"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {dropdownOpen && (
                      <div className="flex flex-col pl-4 mt-2 space-y-2 border-l-2 border-slate-200 dark:border-slate-700">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.path}
                            className={`py-1 text-sm ${
                              pathname === subItem.path
                                ? "text-primary-600 dark:text-primary-400 font-semibold"
                                : "text-slate-600 dark:text-slate-400"
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.path}
                    className={`font-semibold text-base py-1 ${
                      isActive(item.path)
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-primary-900 dark:text-slate-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <hr className="border-slate-200 dark:border-slate-800 my-2" />

            <div className="flex flex-col gap-4 pt-2">
              <a
                href="tel:+916281020418"
                className="flex items-center gap-3 text-base font-semibold text-primary-900 dark:text-slate-300"
              >
                <Phone className="w-5 h-5 text-accent-500" />
                <span>+91 6281020418</span>
              </a>
              <Link
                href="/contact"
                className="bg-primary-600 hover:bg-primary-700 text-white text-center py-3 rounded-lg font-bold shadow-md transition-colors"
              >
                Get Free Consultation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
