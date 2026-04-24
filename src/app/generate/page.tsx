"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  generateWaiver,
  estimateWordCount,
  type WaiverData,
} from "@/lib/waiver-generator";

const STEPS = [
  { label: "Business Info", icon: "🏢" },
  { label: "Risks & Activity", icon: "⚠️" },
  { label: "Legal Clauses", icon: "⚖️" },
  { label: "Customize", icon: "🎨" },
  { label: "Generate", icon: "📄" },
];

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming",
];

const defaultData: WaiverData = {
  businessName: "",
  businessAddress: "",
  businessCity: "",
  businessState: "California",
  businessZip: "",
  activityType: "gym",
  activityDescription: "",
  specificRisks: [],
  customRisks: "",
  equipmentUsed: "",
  physicalRequirements: "",
  assumptionOfRisk: true,
  releaseOfLiability: true,
  indemnification: true,
  medicalAcknowledgment: true,
  photoVideoRelease: false,
  emergencyMedicalConsent: true,
  propertyDamage: true,
  disputeResolution: "arbitration",
  governingState: "California",
  minorParticipants: false,
  effectiveDate: "",
  expirationDate: "",
  additionalTerms: "",
};

function GenerateInner() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WaiverData>(() => {
    const type = searchParams.get("type");
    return { ...defaultData, activityType: type || "gym" };
  });
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const outputRef = useRef<HTMLPreElement>(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("waiverfast-draft");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setData((d) => ({ ...d, ...parsed }));
      } catch {}
    }
  }, []);

  // Auto-save
  useEffect(() => {
    localStorage.setItem("waiverfast-draft", JSON.stringify(data));
  }, [data]);

  const update = (key: keyof WaiverData, value: unknown) => {
    setData((d) => ({ ...d, [key]: value }));
  };

  const handleGenerate = () => {
    const result = generateWaiver(data);
    setOutput(result);
    setStep(4);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `liability-waiver-${data.businessName.replace(/\s+/g, "-").toLowerCase() || "document"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadHtml = () => {
    const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Liability Waiver - ${data.businessName}</title>
<style>body{font-family:Georgia,serif;max-width:800px;margin:40px auto;padding:0 20px;line-height:1.8;color:#1a1a1a;font-size:12pt}
pre{white-space:pre-wrap;word-wrap:break-word;font-family:Georgia,serif;font-size:12pt;line-height:1.8}
@media print{body{margin:0;padding:20px}}</style></head>
<body><pre>${output.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre></body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `liability-waiver-${data.businessName.replace(/\s+/g, "-").toLowerCase() || "document"}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const canProceed = () => {
    if (step === 0) return data.businessName.trim().length > 0;
    if (step === 1) return true;
    if (step === 2) return true;
    if (step === 3) return true;
    return true;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="no-print border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🛡️</span>
            <span className="font-bold text-xl text-slate-900">
              Waiver<span className="text-rose-600">Fast</span>
            </span>
          </Link>
          <span className="text-sm text-slate-500">
            ~{estimateWordCount(data).toLocaleString()} words
          </span>
        </div>
      </nav>

      {/* Progress */}
      <div className="no-print max-w-5xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-8">
          {STEPS.map((s, i) => (
            <button
              key={i}
              onClick={() => {
                if (i < step || (i === 4 && step === 3)) {
                  if (i === 4) handleGenerate();
                  else setStep(i);
                }
              }}
              className={`flex items-center gap-2 text-sm font-medium transition ${
                i === step
                  ? "text-rose-600"
                  : i < step
                  ? "text-emerald-600 cursor-pointer"
                  : "text-slate-400"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  i === step
                    ? "bg-rose-100 text-rose-600"
                    : i < step
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {i < step ? "✓" : s.icon}
              </div>
              <span className="hidden md:inline">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="max-w-3xl mx-auto px-4 pb-20">
        {/* Step 0: Business Info */}
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Business Information</h2>
              <p className="text-slate-600">Tell us about your organization and the activity.</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Business / Organization Name *
                </label>
                <input
                  type="text"
                  value={data.businessName}
                  onChange={(e) => update("businessName", e.target.value)}
                  placeholder="e.g. Summit Fitness Center"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  value={data.businessAddress}
                  onChange={(e) => update("businessAddress", e.target.value)}
                  placeholder="123 Main Street"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                  <input
                    type="text"
                    value={data.businessCity}
                    onChange={(e) => update("businessCity", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                  <select
                    value={data.businessState}
                    onChange={(e) => {
                      update("businessState", e.target.value);
                      update("governingState", e.target.value);
                    }}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  >
                    {US_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">ZIP</label>
                  <input
                    type="text"
                    value={data.businessZip}
                    onChange={(e) => update("businessZip", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Activity Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {[
                    { icon: "🏋️", label: "Gym / Fitness", value: "gym" },
                    { icon: "🧘", label: "Yoga / Pilates", value: "yoga" },
                    { icon: "🧗", label: "Adventure / Climbing", value: "adventure" },
                    { icon: "🤸", label: "Trampoline Park", value: "trampoline" },
                    { icon: "🏊", label: "Water Sports", value: "water" },
                    { icon: "🎪", label: "Events / Festivals", value: "events" },
                    { icon: "🥊", label: "Martial Arts", value: "martial_arts" },
                    { icon: "🐎", label: "Horseback Riding", value: "equine" },
                    { icon: "🚴", label: "Cycling / Outdoor", value: "cycling" },
                    { icon: "⛷️", label: "Ski / Snowboard", value: "ski" },
                    { icon: "🏕️", label: "Camps / Retreats", value: "camp" },
                    { icon: "🎨", label: "Classes / Workshops", value: "workshop" },
                  ].map((t) => (
                    <button
                      key={t.value}
                      onClick={() => update("activityType", t.value)}
                      className={`flex items-center gap-2 p-3 rounded-lg border text-sm text-left transition ${
                        data.activityType === t.value
                          ? "border-rose-500 bg-rose-50 text-rose-700"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <span>{t.icon}</span>
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Risks */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Risks & Activity Details</h2>
              <p className="text-slate-600">
                Describe the activity and any additional risks beyond the defaults for your activity type.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Activity Description
                </label>
                <textarea
                  value={data.activityDescription}
                  onChange={(e) => update("activityDescription", e.target.value)}
                  rows={3}
                  placeholder="Describe the specific activities participants will engage in..."
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Equipment Used
                </label>
                <input
                  type="text"
                  value={data.equipmentUsed}
                  onChange={(e) => update("equipmentUsed", e.target.value)}
                  placeholder="e.g. Free weights, resistance machines, cardio equipment"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Physical Requirements
                </label>
                <input
                  type="text"
                  value={data.physicalRequirements}
                  onChange={(e) => update("physicalRequirements", e.target.value)}
                  placeholder="e.g. Moderate fitness level, ability to stand for extended periods"
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Additional Risks (one per line)
                </label>
                <textarea
                  value={data.customRisks}
                  onChange={(e) => update("customRisks", e.target.value)}
                  rows={4}
                  placeholder="Add any activity-specific risks not covered by the defaults..."
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Default risks for your activity type are already included.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Legal Clauses */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Legal Clauses</h2>
              <p className="text-slate-600">
                Select which clauses to include. All recommended clauses are pre-selected.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              {[
                {
                  key: "assumptionOfRisk" as const,
                  label: "Assumption of Risk",
                  desc: "Participant acknowledges and voluntarily accepts all inherent risks",
                  recommended: true,
                },
                {
                  key: "releaseOfLiability" as const,
                  label: "Release of Liability & Waiver of Claims",
                  desc: "Participant waives right to sue for injuries caused by negligence",
                  recommended: true,
                },
                {
                  key: "indemnification" as const,
                  label: "Indemnification & Hold Harmless",
                  desc: "Participant agrees to cover costs of third-party claims",
                  recommended: true,
                },
                {
                  key: "medicalAcknowledgment" as const,
                  label: "Medical Acknowledgment",
                  desc: "Participant confirms physical fitness and discloses conditions",
                  recommended: true,
                },
                {
                  key: "emergencyMedicalConsent" as const,
                  label: "Emergency Medical Consent",
                  desc: "Authorizes emergency treatment if participant is incapacitated",
                  recommended: true,
                },
                {
                  key: "photoVideoRelease" as const,
                  label: "Photo / Video Release",
                  desc: "Permission to photograph or film for promotional use",
                  recommended: false,
                },
                {
                  key: "propertyDamage" as const,
                  label: "Property Damage & Loss",
                  desc: "Organization not liable for lost/damaged personal property",
                  recommended: true,
                },
                {
                  key: "minorParticipants" as const,
                  label: "Minor Participant Clause",
                  desc: "Includes parent/guardian consent and signature block",
                  recommended: false,
                },
              ].map((clause) => (
                <label
                  key={clause.key}
                  className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition ${
                    data[clause.key]
                      ? "border-rose-200 bg-rose-50/50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={data[clause.key] as boolean}
                    onChange={(e) => update(clause.key, e.target.checked)}
                    className="mt-0.5 w-5 h-5 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{clause.label}</span>
                      {clause.recommended && (
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{clause.desc}</p>
                  </div>
                </label>
              ))}

              <div className="pt-4 border-t border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Dispute Resolution Method
                </label>
                <div className="flex gap-3">
                  {[
                    { value: "arbitration", label: "Binding Arbitration", desc: "Strongest protection" },
                    { value: "mediation", label: "Mediation First", desc: "Collaborative approach" },
                    { value: "litigation", label: "Court Litigation", desc: "Traditional route" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => update("disputeResolution", opt.value)}
                      className={`flex-1 p-3 rounded-lg border text-sm text-center transition ${
                        data.disputeResolution === opt.value
                          ? "border-rose-500 bg-rose-50 text-rose-700"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="font-medium">{opt.label}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Customize */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Customize & Finalize</h2>
              <p className="text-slate-600">
                Set dates, governing law, and any additional terms.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Governing State
                </label>
                <select
                  value={data.governingState}
                  onChange={(e) => update("governingState", e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                >
                  {US_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Effective Date
                  </label>
                  <input
                    type="date"
                    value={data.effectiveDate}
                    onChange={(e) => update("effectiveDate", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Expiration Date (optional)
                  </label>
                  <input
                    type="date"
                    value={data.expirationDate}
                    onChange={(e) => update("expirationDate", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Additional Terms or Special Conditions
                </label>
                <textarea
                  value={data.additionalTerms}
                  onChange={(e) => update("additionalTerms", e.target.value)}
                  rows={4}
                  placeholder="Add any custom terms, rules, or conditions specific to your activity..."
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                />
              </div>
            </div>

            {/* Preview summary */}
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-6">
              <h3 className="font-semibold text-rose-800 mb-3">📋 Waiver Summary</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-slate-500">Business:</span> <span className="font-medium">{data.businessName || "—"}</span></div>
                <div><span className="text-slate-500">Activity:</span> <span className="font-medium">{data.activityType}</span></div>
                <div><span className="text-slate-500">Governing State:</span> <span className="font-medium">{data.governingState}</span></div>
                <div><span className="text-slate-500">Dispute:</span> <span className="font-medium capitalize">{data.disputeResolution}</span></div>
                <div><span className="text-slate-500">Est. Words:</span> <span className="font-medium">{estimateWordCount(data).toLocaleString()}</span></div>
                <div><span className="text-slate-500">Minor Clause:</span> <span className="font-medium">{data.minorParticipants ? "Yes" : "No"}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Output */}
        {step === 4 && output && (
          <div className="space-y-6">
            <div className="no-print">
              <h2 className="text-2xl font-bold mb-2">Your Liability Waiver</h2>
              <p className="text-slate-600">
                Review, copy, download, or print your generated waiver.
              </p>
            </div>

            {/* Actions */}
            <div className="no-print flex flex-wrap gap-3">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 bg-rose-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-rose-700 transition"
              >
                {copied ? "✓ Copied!" : "📋 Copy to Clipboard"}
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 bg-slate-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition"
              >
                📥 Download .txt
              </button>
              <button
                onClick={handleDownloadHtml}
                className="flex items-center gap-2 bg-slate-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition"
              >
                🌐 Download .html
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 bg-slate-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition"
              >
                🖨️ Print
              </button>
              <button
                onClick={() => setStep(0)}
                className="flex items-center gap-2 border border-slate-300 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
              >
                ← Edit & Regenerate
              </button>
            </div>

            {/* Output */}
            <div className="bg-white rounded-xl border border-slate-200 p-8">
              <pre
                ref={outputRef}
                className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800 font-serif"
              >
                {output}
              </pre>
            </div>

            {/* Disclaimer */}
            <div className="no-print bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <strong>⚠️ Legal Disclaimer:</strong> This waiver is generated as a template for
              informational purposes only. It does not constitute legal advice. We strongly
              recommend having this document reviewed by a licensed attorney in your state before
              use. Laws regarding liability waivers vary by jurisdiction.
            </div>
          </div>
        )}

        {/* Navigation */}
        {step < 4 && (
          <div className="no-print flex justify-between mt-8">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="px-6 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Back
            </button>
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="px-6 py-2.5 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleGenerate}
                className="px-8 py-2.5 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition shadow-lg shadow-rose-600/25"
              >
                🛡️ Generate Waiver
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center"><span className="text-slate-400">Loading...</span></div>}>
      <GenerateInner />
    </Suspense>
  );
}
