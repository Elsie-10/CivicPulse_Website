import { useState } from 'react';
import { SPONSORS, type SponsorItem } from '../data/templateContent';

function SponsorGeometricMark({ type }: { type: SponsorItem['markType'] }) {
  switch (type) {
    case 'northbridge':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-slate-900 shrink-0" aria-hidden="true">
          <rect x="4" y="8" width="10" height="20" fill="currentColor" />
          <polygon points="18,8 32,8 32,28 18,18" fill="#2563eb" />
        </svg>
      );
    case 'helios':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-slate-900 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="18" cy="18" r="4" fill="#2563eb" />
        </svg>
      );
    case 'kestrel':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-slate-900 shrink-0" aria-hidden="true">
          <polygon points="18,4 32,14 26,32 10,32 4,14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="18,11 25,18 18,25 11,18" fill="#2563eb" />
        </svg>
      );
    case 'vanguard':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-slate-900 shrink-0" aria-hidden="true">
          <path d="M6 8 L18 28 L30 8" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" />
          <circle cx="18" cy="12" r="3" fill="#2563eb" />
        </svg>
      );
    case 'nordic':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-slate-900 shrink-0" aria-hidden="true">
          <rect x="5" y="5" width="11" height="11" fill="currentColor" />
          <rect x="20" y="5" width="11" height="11" fill="#2563eb" />
          <rect x="5" y="20" width="11" height="11" fill="#2563eb" />
          <rect x="20" y="20" width="11" height="11" fill="currentColor" />
        </svg>
      );
    case 'alderwood':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-slate-900 shrink-0" aria-hidden="true">
          <polygon points="18,5 31,29 5,29" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <line x1="18" y1="5" x2="18" y2="29" stroke="#2563eb" strokeWidth="2.5" />
        </svg>
      );
  }
}

export function SponsorsSection() {
  const [selectedSponsorId, setSelectedSponsorId] = useState<string>(SPONSORS[0].id);

  const selectedSponsor =
    SPONSORS.find((s) => s.id === selectedSponsorId) ?? SPONSORS[0];

  return (
    <section id="sponsors" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-sm font-medium text-blue-700">Sponsors &amp; Partners</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
            Backed by infrastructure and security leaders.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Select any sponsor below to inspect our joint initiatives, security audits, and shared compute infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Sponsor Logo Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SPONSORS.map((sponsor) => {
              const active = sponsor.id === selectedSponsor.id;
              return (
                <button
                  key={sponsor.id}
                  type="button"
                  onClick={() => setSelectedSponsorId(sponsor.id)}
                  className={`text-left p-5 rounded-xl border transition-colors flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    active
                      ? 'bg-[#f8f9fb] border-blue-600 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <SponsorGeometricMark type={sponsor.markType} />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-slate-900 truncate">
                      {sponsor.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">
                      {sponsor.tier}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sponsor Partnership Brief */}
          <div className="lg:col-span-5 bg-[#f8f9fb] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <SponsorGeometricMark type={selectedSponsor.markType} />
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {selectedSponsor.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span>{selectedSponsor.tier}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedSponsor.sector}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedSponsor.summary}
              </p>

              <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-1">
                <p className="text-xs font-semibold text-slate-900">Joint Outcome</p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedSponsor.jointOutcome}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>{selectedSponsor.since}</span>
              <span className="font-medium text-blue-700">Verified Sponsor Program</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
