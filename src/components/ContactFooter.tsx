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
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedMember) {
      setSelectedContact(preselectedMember.id);
      setSubmitted(false);
    }
  }, [preselectedMember]);

 
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const trimmedName = fullName.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName) {
    setError('Please enter your full name.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    setError('Please enter a valid email address.');
    return;
  }

  setError(null);
  setIsSubmitting(true);

  try {
    const formData = new FormData();

    formData.append('name', trimmedName);
    formData.append('email', trimmedEmail);
    formData.append('_replyto', trimmedEmail);
    formData.append('organization', company.trim() || 'Not provided');

    formData.append(
      'preferred_contact',
      selectedContact === 'general'
        ? 'Any available CivicPulse contact'
        : TEAM_MEMBERS.find(
            (member) => member.id === selectedContact
          )?.name ?? 'CivicPulse team'
    );

    formData.append('message', notes.trim() || 'No message provided');
    formData.append('_subject', `New CivicPulse inquiry from ${trimmedName}`);

    const response = await fetch(
      'https://formspree.io/f/mwlbkqea',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.errors?.map((error: { message: string }) => error.message).join(', ')
        || 'Unable to submit your message.'
      );
    }

    setSubmitted(true);
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : 'We could not send your message. Please try again.'
    );
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <>
      <section id="contact" className="py-20 lg:py-24 bg-[#0b0e14] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-blue-400">Get in Touch</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Connect with CivicPulse
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Get in touch to learn more about community infrastructure reporting, municipal response and public accountability.
              </p>

              <div className="pt-4 space-y-2 text-sm text-slate-300">
                {BRAND_CONFIG.contactEmail && <p>
                  Direct email:{' '}
                  <a
                    href={`mailto:${BRAND_CONFIG.contactEmail}`}
                    className="font-medium text-white hover:underline"
                  >
                    {BRAND_CONFIG.contactEmail}
                  </a>
                </p>}
                <p>Working across communities in Kenya</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-blue-600 mx-auto" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-slate-900">
                    Thanks for reaching out
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thanks, {fullName}. Your message has been submitted. We can reply to{' '}
                    <span className="font-medium text-slate-900">{email}</span>.
                    {selectedContact !== 'general' && (
                      <>
                        {' '}Your selected contact is{' '}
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
                        Email address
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
                        Contact preference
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
                      How can we help?
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share a question or tell us about an infrastructure issue."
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
                      disabled={isSubmitting}
                      className="px-6 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 disabled:cursor-wait disabled:opacity-70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      {isSubmitting ? 'Sending…' : 'Send Message'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b0e14] border-t border-slate-800/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-white">
              {BRAND_CONFIG.name}
            </p>
            <p className="text-xs text-slate-400">
              Â© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
            <a href="#application" className="hover:text-slate-900 transition-colors">
              Platform
            </a>
            <a href="#achievements" className="hover:text-slate-900 transition-colors">
              Achievements
            </a>
            <a href="#team" className="hover:text-slate-900 transition-colors">
              Team
            </a>
            <a href="#sponsors" className="hover:text-slate-900 transition-colors">
              Stakeholders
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
