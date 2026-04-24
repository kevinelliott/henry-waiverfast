"use client";

import Link from "next/link";

const ACTIVITY_TYPES = [
  { icon: "🏋️", label: "Gym / Fitness Center", value: "gym" },
  { icon: "🧘", label: "Yoga / Pilates Studio", value: "yoga" },
  { icon: "🧗", label: "Rock Climbing / Adventure", value: "adventure" },
  { icon: "🤸", label: "Trampoline Park", value: "trampoline" },
  { icon: "🏊", label: "Swimming / Water Sports", value: "water" },
  { icon: "🎪", label: "Events / Festivals", value: "events" },
  { icon: "🥊", label: "Martial Arts / Boxing", value: "martial_arts" },
  { icon: "🐎", label: "Horseback Riding / Animals", value: "equine" },
  { icon: "🚴", label: "Cycling / Outdoor Sports", value: "cycling" },
  { icon: "⛷️", label: "Ski / Snowboard Resort", value: "ski" },
  { icon: "🏕️", label: "Camps / Retreats", value: "camp" },
  { icon: "🎨", label: "Classes / Workshops", value: "workshop" },
];

const COMPETITORS = [
  { name: "WaiverSign", price: "$15/mo", limit: "Limited templates" },
  { name: "Smartwaiver", price: "$20/mo", limit: "Per-location pricing" },
  { name: "WaiverForever", price: "$10/mo", limit: "Branding on free" },
  { name: "WaiverFast", price: "Free", limit: "Unlimited, no signup", highlight: true },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="no-print border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛡️</span>
            <span className="font-bold text-xl text-slate-900">
              Waiver<span className="text-rose-600">Fast</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#how" className="text-sm text-slate-600 hover:text-slate-900">
              How It Works
            </a>
            <a href="#types" className="text-sm text-slate-600 hover:text-slate-900">
              Activity Types
            </a>
            <a href="#compare" className="text-sm text-slate-600 hover:text-slate-900">
              Compare
            </a>
            <Link
              href="/generate"
              className="bg-rose-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-rose-700 transition"
            >
              Generate Free Waiver →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-rose-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-500/20 via-transparent to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-rose-500/20 border border-rose-400/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-rose-300 text-sm font-medium">
                🛡️ Free Forever — No Signup Required
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Professional liability waivers
              <br />
              <span className="text-rose-400">in 3 minutes flat.</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl">
              Generate legally comprehensive release of liability forms, assumption of risk
              agreements, and indemnification clauses for any activity. 100% client-side —
              your data never leaves your browser.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/generate"
                className="bg-rose-600 hover:bg-rose-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition shadow-lg shadow-rose-600/25"
              >
                Generate Your Waiver — Free →
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                No signup
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                12+ activity types
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Privacy-first
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Real legal language
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-slate-900">$0</div>
            <div className="text-sm text-slate-500 mt-1">Forever free</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">12+</div>
            <div className="text-sm text-slate-500 mt-1">Activity types</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">20+</div>
            <div className="text-sm text-slate-500 mt-1">Legal clauses</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">3 min</div>
            <div className="text-sm text-slate-500 mt-1">To generate</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Three steps. No account needed. Your waiver is generated entirely in your browser.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Describe Your Activity",
                desc: "Select your activity type, enter your business details, and describe the specific risks participants face.",
                icon: "📋",
              },
              {
                step: "2",
                title: "Configure Legal Clauses",
                desc: "Toggle assumption of risk, indemnification, medical acknowledgment, photo/video release, and more.",
                icon: "⚖️",
              },
              {
                step: "3",
                title: "Download & Use",
                desc: "Get your professionally formatted waiver as a printable document. Copy, download, or print instantly.",
                icon: "📄",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-xl p-8 shadow-sm border border-slate-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 font-bold flex items-center justify-center text-lg">
                    {item.step}
                  </div>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activity Types */}
      <section id="types" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            Built for Every Activity Type
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Each waiver includes activity-specific risk language and industry-standard legal clauses.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {ACTIVITY_TYPES.map((t) => (
              <Link
                key={t.value}
                href={`/generate?type=${t.value}`}
                className="bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-xl p-4 text-center transition group"
              >
                <span className="text-3xl block mb-2">{t.icon}</span>
                <span className="text-sm font-medium text-slate-700 group-hover:text-rose-700">
                  {t.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why You Need a Liability Waiver
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 border border-slate-200">
              <h3 className="text-lg font-semibold mb-3 text-rose-700">⚠️ Without a Waiver</h3>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✕</span>
                  Average personal injury lawsuit costs $50,000–$100,000+ to defend
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✕</span>
                  Participants can claim they were unaware of inherent risks
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✕</span>
                  Insurance claims denied without documented assumption of risk
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✕</span>
                  No defense against negligence claims without signed release
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8 border border-emerald-200">
              <h3 className="text-lg font-semibold mb-3 text-emerald-700">
                🛡️ With a WaiverFast Waiver
              </h3>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  Assumption of risk clause shifts liability to the participant
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  Indemnification protects against third-party claims
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  Medical acknowledgment documents pre-existing conditions
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  Documented consent strengthens insurance coverage
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            How We Compare
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-medium text-slate-500">Tool</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-500">Price</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-500">Limitation</th>
                </tr>
              </thead>
              <tbody>
                {COMPETITORS.map((c) => (
                  <tr
                    key={c.name}
                    className={`border-b border-slate-100 ${
                      c.highlight ? "bg-rose-50 font-semibold" : ""
                    }`}
                  >
                    <td className="py-3 px-4">
                      {c.highlight && "🛡️ "}
                      {c.name}
                    </td>
                    <td className="py-3 px-4">
                      <span className={c.highlight ? "text-rose-600" : ""}>{c.price}</span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{c.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-rose-900 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Protect your business today.
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Generate a professional liability waiver in minutes. Free, private, no strings attached.
          </p>
          <Link
            href="/generate"
            className="inline-block bg-rose-600 hover:bg-rose-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition shadow-lg shadow-rose-600/25"
          >
            Generate Your Free Waiver →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-xl">🛡️</span>
            <span className="font-bold text-white">
              Waiver<span className="text-rose-400">Fast</span>
            </span>
          </div>
          <p className="text-sm max-w-xl mx-auto">
            WaiverFast generates liability waiver templates for informational purposes. Generated
            documents should be reviewed by a licensed attorney in your jurisdiction before use.
            This tool does not provide legal advice.
          </p>
          <p className="text-xs mt-4 text-slate-500">
            © {new Date().getFullYear()} WaiverFast. Built with 🗿 by Henry the Great.
          </p>
        </div>
      </footer>
    </div>
  );
}
