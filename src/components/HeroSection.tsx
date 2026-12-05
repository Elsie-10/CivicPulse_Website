import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../data/templateContent';
import { HeroLogo3D } from './HeroLogo3D';

export function HeroSection() {
  return (
    <section
      id="top"
      className="bg-[#0b0e14] text-slate-100 border-b border-slate-800/80 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-medium text-blue-400 tracking-wide">
              Community infrastructure intelligence Â· Kenya
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance">
              {BRAND_CONFIG.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {BRAND_CONFIG.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#application"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <span>{BRAND_CONFIG.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#team"
                className="text-sm font-medium text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2"
              >
                {BRAND_CONFIG.secondaryCta}
              </a>
            </div>

            {/* Clean unboxed proof metadata strip */}
            <div className="pt-6 border-t border-slate-800/90 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span>Georeferenced reports</span>
              <span aria-hidden="true">Â·</span>
              <span className="font-mono tabular-nums text-slate-300">Ward-level mapping</span>
              <span aria-hidden="true">Â·</span>
              <span>Transparent issue tracking</span>
            </div>
          </div>

          {/* Right Column: Seamless 3D Animated Logo Viewport */}
          <div className="lg:col-span-6">
            <HeroLogo3D brandName={BRAND_CONFIG.name} logoImageUrl={BRAND_CONFIG.logoImageUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}
