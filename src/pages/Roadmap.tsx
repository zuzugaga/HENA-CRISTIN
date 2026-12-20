import { CheckCircle2, Circle } from 'lucide-react';
import { ROADMAP_PHASES } from '../data';
import { useApp } from '../context/AppContext';
import { PageHeader, ProgressBar } from '../components/UI';

export default function Roadmap() {
  const { completedRoadmap, toggleRoadmapItem, settings } = useApp();
  const total = ROADMAP_PHASES.reduce((s, p) => s + p.items.length, 0);
  const done = completedRoadmap.length;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`Personalized Plan · ${settings.weeklyHours} hrs/week`}
        title="Learning Roadmap"
        description="Work through structured phases, check off completed activities, and watch your readiness grow across refreshes."
      />

      <div className="glass-panel p-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white">Overall Roadmap Completion</span>
          <span className="font-mono text-xs text-sky-300 tabular">{done} of {total} completed</span>
        </div>
        <ProgressBar value={pct} />
      </div>

      <div className="space-y-6">
        {ROADMAP_PHASES.map((phase) => {
          const phaseDone = phase.items.filter((i) => completedRoadmap.includes(i.id)).length;
          return (
            <div key={phase.phase} className="glass-panel p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                <div>
                  <div className="text-[11px] font-mono text-sky-300">{phase.phase} · {phase.duration}</div>
                  <h2 className="font-display text-xl font-light text-white mt-0.5">{phase.title}</h2>
                </div>
                <span className="text-xs font-mono text-slate-400 tabular">{phaseDone}/{phase.items.length} done</span>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {phase.items.map((item) => {
                  const checked = completedRoadmap.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleRoadmapItem(item.id)}
                      className="flex w-full items-start gap-3.5 py-3.5 text-left group cursor-pointer"
                    >
                      {checked ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-500 group-hover:text-sky-300 shrink-0 mt-0.5 transition-colors" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm transition-colors ${checked ? 'text-slate-400 line-through' : 'text-white'}`}>
                          {item.title}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {item.type} · Resource: {item.resource}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
