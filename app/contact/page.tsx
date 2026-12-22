"use client";

import { useState } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import { studioConfig } from "@/data/studio";

const TYPOLOGIES = [
  "Private Residence",
  "Interior Architecture",
  "Boutique Hospitality",
  "Cultural / Gallery Space",
];

const SCALES = ["Under 500 m²", "500 – 1,000 m²", "1,000+ m² Estate"];

export default function ContactPage() {
  const [typology, setTypology] = useState(TYPOLOGIES[0]);
  const [scale, setScale] = useState(SCALES[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#F4F1EA] text-[#141413] pt-36 pb-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Studio Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B4532A]">
              Private Commissions
            </p>
            <h1 className="font-serif-arch mt-4 text-5xl sm:text-6xl font-normal leading-[0.98]">
              Begin a{" "}
              <span className="italic text-[#B4532A]">conversation.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#666159]">
              Tell us about your site, architectural aspirations, and timeline.
              A studio principal will respond within 48 hours to arrange an
              initial site or video consultation.
            </p>

            <div className="mt-12 space-y-6 border-t border-[#141413]/12 pt-8 text-sm">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#666159]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${studioConfig.email}`}
                  className="mt-1 inline-block font-serif-arch text-2xl text-[#141413] hover:text-[#B4532A] transition-colors"
                >
                  {studioConfig.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#666159]">
                  Studio Desk
                </p>
                <p className="mt-1 text-base font-medium text-[#141413]">
                  {studioConfig.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Right Commission Form */}
          <div className="lg:col-span-7 bg-white/75 border border-[#141413]/12 p-7 sm:p-12">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B4532A] text-[#F4F1EA]">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="font-serif-arch mt-6 text-3xl sm:text-4xl text-[#141413]">
                  Commission Brief Received.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#666159]">
                  Thank you, {name}. Your{" "}
                  <strong className="text-[#141413]">{typology}</strong> inquiry
                  ({scale}) has been logged for our studio principals.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setLocation("");
                    setBrief("");
                  }}
                  className="mt-8 border border-[#141413] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#141413] hover:text-[#F4F1EA] transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#666159] mb-3">
                    Commission Typology
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TYPOLOGIES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTypology(t)}
                        className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          typology === t
                            ? "border-[#141413] bg-[#141413] text-[#F4F1EA]"
                            : "border-[#141413]/15 bg-transparent text-[#141413] hover:border-[#B4532A]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#666159] mb-3">
                    Estimated Area
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SCALES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setScale(s)}
                        className={`px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          scale === s
                            ? "border-[#B4532A] bg-[#B4532A] text-[#F4F1EA]"
                            : "border-[#141413]/15 bg-transparent text-[#141413] hover:border-[#B4532A]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#666159] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Adaeze Okafor"
                      className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-sm text-[#141413] focus:border-[#B4532A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#666159] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="adaeze@domain.com"
                      className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-sm text-[#141413] focus:border-[#B4532A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#666159] mb-2">
                    Site Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Ikoyi, Lagos / Cascais, Portugal"
                    className="w-full border-b border-[#141413]/25 bg-transparent py-3 text-sm text-[#141413] focus:border-[#B4532A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#666159] mb-2">
                    Project Brief
                  </label>
                  <textarea
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share site context, desired timeline, and architectural vision..."
                    className="w-full border border-[#141413]/20 bg-transparent p-4 text-sm text-[#141413] focus:border-[#B4532A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#141413] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F4F1EA] hover:bg-[#B4532A] transition-colors cursor-pointer"
                >
                  Submit Commission Inquiry
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
