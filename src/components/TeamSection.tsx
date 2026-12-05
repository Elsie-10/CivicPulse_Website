import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../data/templateContent';

interface TeamSectionProps {
  onConnectWithMember: (member: TeamMember) => void;
}

export function TeamSection({ onConnectWithMember }: TeamSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(TEAM_MEMBERS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="team" className="py-20 lg:py-28 bg-[#f8f9fb] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-sm font-medium text-blue-700">Leadership Team</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
            Three builders working directly with every client.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            When you partner with us, you collaborate directly with the architects and strategists who built the platform—no handoffs to anonymous account layers.
          </p>
        </div>

        {/* 3-Column Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {TEAM_MEMBERS.map((member) => {
            const isExpanded = expandedId === member.id;
            const imgFailed = failedImages[member.id];
            const firstName = member.name.split(' ')[0];

            return (
              <article
                key={member.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                {/* 3:4 Editorial Portrait */}
                <div className="aspect-[3/4] w-full bg-slate-100 overflow-hidden relative">
                  {!imgFailed ? (
                    <img
                      src={member.imageUrl}
                      alt={`${member.name}, ${member.role}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [member.id]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 text-slate-700 p-6 text-center">
                      <span className="font-display text-3xl font-semibold">
                        {member.name
                          .split(' ')
                          .map((part) => part[0])
                          .join('')}
                      </span>
                      <span className="text-xs mt-2 text-slate-600">{member.role}</span>
                    </div>
                  )}
                </div>

                {/* Member Details */}
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-slate-900">
                        {member.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mt-1">
                        <span className="font-medium text-slate-700">{member.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{member.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{member.tenure}</span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {member.shortBio}
                    </p>

                    {isExpanded && (
                      <div className="pt-3 border-t border-slate-200 space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-slate-900 mb-1">
                            How {firstName} works with clients
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {member.clientFocus}
                          </p>
                        </div>

                        <ul className="space-y-1.5">
                          {member.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2 text-xs text-slate-700"
                            >
                              <Check
                                className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Interactive Actions */}
                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : member.id)
                      }
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors py-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>{isExpanded ? 'Hide Background' : 'Client Brief'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onConnectWithMember(member)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 transition-colors py-1.5 whitespace-nowrap shrink-0"
                    >
                      <span>Meet {firstName}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
