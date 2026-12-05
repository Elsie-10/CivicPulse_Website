import { useEffect, useState } from 'react';
import { Play, CheckCircle2, Monitor, SlidersHorizontal } from 'lucide-react';
import { APP_MODULES, type AppModule } from '../data/templateContent';

export function ApplicationShowcase() {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(APP_MODULES[0].id);
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'sandbox' | 'studio'>('sandbox');
  const [isSimulating, setIsSimulating] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const activeModule: AppModule =
    APP_MODULES.find((m) => m.id === selectedModuleId) ?? APP_MODULES[0];

  const activeStep =
    activeModule.simulationSteps[selectedStepIndex] ?? activeModule.simulationSteps[0];

  useEffect(() => {
    setSelectedStepIndex(0);
    setIsSimulating(false);
  }, [selectedModuleId]);

  useEffect(() => {
    if (!isSimulating) return;
    const timer = window.setInterval(() => {
      setSelectedStepIndex((prev) => {
        if (prev >= activeModule.simulationSteps.length - 1) {
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);

    return () => window.clearInterval(timer);
  }, [isSimulating, activeModule.simulationSteps.length]);

  const handleRunSimulation = () => {
    setViewMode('sandbox');
    setSelectedStepIndex(0);
    setIsSimulating(true);
  };

  return (
    <section id="application" className="py-20 lg:py-28 bg-[#f8f9fb] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-blue-700">The Application</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
              Explore how every workflow stage operates in practice.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Select a capability below to test its interactive execution sequence, inspect system benchmarks, or switch to the studio workspace view.
            </p>
          </div>

          {/* Segmented Interactive Mode Switch */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('sandbox')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'sandbox'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Interactive Walkthrough</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('studio')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'studio'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Workspace Environment</span>
            </button>
          </div>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Numbered Module Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {APP_MODULES.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    isSelected
                      ? 'bg-white border-blue-600 shadow-sm'
                      : 'bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-1.5">
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {mod.index}. {mod.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-2.5">
                    {mod.summary}
                  </p>
                  <p className="text-xs font-medium text-blue-700">{mod.outcome}</p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Workbench */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            {viewMode === 'sandbox' ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Module {activeModule.index} · Interactive Sequence
                    </p>
                    <h3 className="font-display text-xl font-semibold text-slate-900 mt-0.5">
                      {activeModule.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleRunSimulation}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isSimulating ? 'Running Sequence...' : 'Run Sequence'}</span>
                  </button>
                </div>

                {/* Clickable Pipeline Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeModule.simulationSteps.map((step, idx) => {
                    const active = idx === selectedStepIndex;
                    const completed = idx < selectedStepIndex;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => {
                          setIsSimulating(false);
                          setSelectedStepIndex(idx);
                        }}
                        className={`text-left p-4 rounded-lg border transition-colors ${
                          active
                            ? 'bg-blue-50/70 border-blue-600'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-xs tabular-nums text-slate-500">
                            0{idx + 1}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-slate-600">
                            {step.duration}
                          </span>
                        </div>
                        <p className="font-display text-sm font-semibold text-slate-900 mb-1">
                          {step.name}
                        </p>
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 ${
                              active || completed ? 'text-blue-600' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{step.statusLabel}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Step Explanation Panel */}
                <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      Active Stage · {activeStep.name}
                    </span>
                    <span className="font-mono tabular-nums text-slate-700">
                      Timing: {activeStep.duration}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {activeStep.description}
                  </p>
                </div>

                {/* Module Specs Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                  {activeModule.interactiveSpecs.map((spec) => (
                    <div key={spec.label} className="space-y-1">
                      <p className="text-xs text-slate-500">{spec.label}</p>
                      <p className="font-mono text-xl font-semibold tabular-nums text-slate-900">
                        {spec.value}
                      </p>
                      <p className="text-xs text-slate-600">{spec.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full space-y-5">
                <div className="relative rounded-lg overflow-hidden border border-slate-200 aspect-video bg-slate-900">
                  {!imageFailed ? (
                    <img
                      src="/src/assets/images/app_studio_context_1796456596533.jpg"
                      alt="Meridian architectural application running on calibrated studio workstation"
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-800 to-slate-950 text-slate-200">
                      <Monitor className="w-8 h-8 text-blue-400 mb-2" aria-hidden="true" />
                      <p className="font-display text-base font-semibold">
                        Meridian Desktop &amp; Web Studio
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Cross-platform collaborative workspace environment
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5">
                    <p className="text-xs text-slate-300">
                      Production Workstation · Multi-Display Sync
                    </p>
                    <p className="font-display text-base font-semibold text-white mt-0.5">
                      Built for high-resolution spatial review and engineering sign-off.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {activeModule.interactiveSpecs.map((spec) => (
                    <div key={spec.label} className="space-y-1">
                      <p className="text-xs text-slate-500">{spec.label}</p>
                      <p className="font-mono text-xl font-semibold tabular-nums text-slate-900">
                        {spec.value}
                      </p>
                      <p className="text-xs text-slate-600">{spec.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
