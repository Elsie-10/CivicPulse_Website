import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  type LucideIcon,
} from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../data/templateContent';

const SOCIAL_ICONS: Record<TeamMember['socialLinks'][number]['icon'], LucideIcon> = {
  portfolio: Globe,
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  instagram: Instagram,
};

interface TeamSectionProps {
  onConnectWithMember: (member: TeamMember) => void;
}

export function TeamSection({ onConnectWithMember }: TeamSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(TEAM_MEMBERS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="team" className="py-20 lg:py-28 bg-[#0b0e14] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-sm font-medium text-blue-400">The People Behind CivicPulse</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
            Building a clearer link between communities and local action.
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            CivicPulse brings residents, local authorities and civil society into a shared view of infrastructure issues and response.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {TEAM_MEMBERS.map((member) => {
            const isExpanded = expandedId === member.id;
            const imgFailed = !member.imageUrl || failedImages[member.id];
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
                        <span aria-hidden="true">.</span>
                        <span>{member.location}</span>
                        <span aria-hidden="true">.</span>
                        <span>{member.tenure}</span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {member.shortBio}
                    </p>

                    {isExpanded && (
                      <div className="pt-3 border-t border-slate-200 space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-slate-900 mb-1">About</p>
                          <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                            {member.bio}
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
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <div className="flex items-center gap-3">
                      {member.socialLinks.map((link) => {
                        const Icon = SOCIAL_ICONS[link.icon];

                        return (
                          <a
                            key={link.label}
                            href={link.url}
                            target={link.icon === 'email' ? undefined : '_blank'}
                            rel={link.icon === 'email' ? undefined : 'noreferrer'}
                            aria-label={`${member.name} on ${link.label}`}
                            title={link.label}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : member.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors py-1.5 whitespace-nowrap shrink-0"
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Learn More'}</span>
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
                        <span>Contact {firstName}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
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
