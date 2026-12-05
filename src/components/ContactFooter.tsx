import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG, TEAM_MEMBERS, type TeamMember } from '../data/templateContent';

interface ContactFooterProps {
  preselectedMember: TeamMember | null;
}

export function ContactFooter({ preselectedMember }: ContactFooterProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedContact, setSelectedContact] = useState<string>('general');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedMember) {
      setSelectedContact(preselectedMember.id);
      setSubmitted(false);
    }
  }, [preselectedMember]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <>
      <section id="contact" className="py-20 lg:py-24 bg-[#f8f9fb] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-blue-700">Get in Touch</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                Schedule an application walkthrough with our team.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Share your product goals or technical requirements. One of our three team leads will respond within one business day with a tailored session link.
              </p>

              <div className="pt-4 space-y-2 text-sm text-slate-600">
                <p>
                  Direct email:{' '}
                  <a
                    href={`mailto:${BRAND_CONFIG.contactEmail}`}
                    className="font-medium text-slate-900 hover:underline"
                  >
                    {BRAND_CONFIG.contactEmail}
                  </a>
                </p>
                <p>Offices: Zurich · San Francisco · London</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-blue-600 mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-slate-900">
                    Request received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, {fullName}. A confirmation has been queued for{' '}
                    <span className="font-medium text-slate-900">{email}</span>
                    {selectedContact !== 'general' && (
                      <>
                        {' '}
                        with{' '}
                        <span className="font-medium text-slate-900">
                          {TEAM_MEMBERS.find((m) => m.id === selectedContact)?.name}
                        </span>
                      </>
                    )}
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setCompany('');
                      setNotes('');
                    }}
                    className="px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Organization (Optional)
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Systems"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-member"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Preferred Team Contact
                      </label>
                      <select
                        id="contact-member"
                        value={selectedContact}
                        onChange={(e) => setSelectedContact(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:border-blue-600"
                      >
                        <option value="general">Any Available Lead</option>
                        {TEAM_MEMBERS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name} ({m.role.split('&')[0].trim()})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Project Overview
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us what you are building and what you would like to see in the demo..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-600">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      Request Walkthrough
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-slate-900">
              {BRAND_CONFIG.name}
            </p>
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#application" className="hover:text-slate-900 transition-colors">
              Application
            </a>
            <a href="#achievements" className="hover:text-slate-900 transition-colors">
              Achievements
            </a>
            <a href="#team" className="hover:text-slate-900 transition-colors">
              Team
            </a>
            <a href="#sponsors" className="hover:text-slate-900 transition-colors">
              Sponsors
            </a>
            <a href="#contact" className="hover:text-slate-900 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
