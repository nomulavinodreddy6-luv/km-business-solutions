import { ShieldCheck, Zap, Coins, Award } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: <Award className="w-8 h-8 text-primary-500" />,
      title: "Government Certified Experts",
      desc: "Licensed consultants handling your compliance, registrations, and marketing securely.",
    },
    {
      icon: <Zap className="w-8 h-8 text-accent-500" />,
      title: "Super-Fast Turnaround",
      desc: "Time-optimized processing with regular SMS/WhatsApp notifications on progress.",
    },
    {
      icon: <Coins className="w-8 h-8 text-primary-500" />,
      title: "100% Transparent Fees",
      desc: "Upfront pricing with no surprise charges. Affordable compliance for local startups.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent-500" />,
      title: "Data Confidentiality",
      desc: "Your files, financial records, and commercial credentials are encrypted and secure.",
    },
  ];

  return (
    <section className="py-12 bg-white dark:bg-primary-900/10 border-y border-slate-100 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((b, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-primary-900/40 transition-colors duration-200"
            >
              <div className="shrink-0 p-2.5 bg-slate-100/70 dark:bg-slate-800/70 rounded-xl h-fit">
                {b.icon}
              </div>
              <div className="flex flex-col">
                <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-1">
                  {b.title}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
