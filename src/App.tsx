/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ApplicationShowcase } from './components/ApplicationShowcase';
import { AchievementsSection } from './components/AchievementsSection';
import { TeamSection } from './components/TeamSection';
import { SponsorsSection } from './components/SponsorsSection';
import { ContactFooter } from './components/ContactFooter';
import type { TeamMember } from './data/templateContent';

export default function App() {
  const [selectedContactMember, setSelectedContactMember] = useState<TeamMember | null>(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConnectWithMember = (member: TeamMember) => {
    setSelectedContactMember(member);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fb] text-slate-900">
      <Navbar onBookDemo={scrollToContact} />
      <main className="flex-1">
        <HeroSection />
        <ApplicationShowcase />
        <AchievementsSection />
        <TeamSection onConnectWithMember={handleConnectWithMember} />
        <SponsorsSection />
        <ContactFooter preselectedMember={selectedContactMember} />
      </main>
    </div>
  );
}
