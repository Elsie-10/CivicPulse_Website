import { useState } from 'react';
import { ACHIEVEMENTS } from '../data/templateContent';

type FilterType = 'all' | 'scale' | 'recognition';

export function AchievementsSection() {
  const [filter, setFilter] = useState<FilterType>('all');

  const visibleItems =
    filter === 'all'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === filter);

  return (
    <section id="achievements" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-blue-700">Achievements &amp; Milestones</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
              CivicPulse achievements
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Project milestones and achievements will be added here.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          {ACHIEVEMENTS.length > 0 && <div
            role="tablist"
            aria-label="Filter achievements"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto"
          >
            {[
              { id: 'all', label: 'All Milestones' },
              { id: 'scale', label: 'Scale & Uptime' },
              { id: 'recognition', label: 'Recognition' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id as FilterType)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>}
        </div>

        {/* Clean Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="p-6 rounded-xl bg-[#f8f9fb] border border-slate-200 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-slate-900">
                  {item.metric}
                </p>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.context}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/90 flex items-center gap-2 text-xs text-slate-500">
                <span className="font-mono tabular-nums">{item.year}</span>
                <span aria-hidden="true">Â·</span>
                <span>{item.verifier}</span>
              </div>
            </article>
          ))}
        </div>
        {visibleItems.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-[#f8f9fb] px-6 py-10 text-center text-sm text-slate-600">
            Achievements and milestones will appear here.
          </div>
        )}
      </div>
    </section>
  );
}
