import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CAREERS, SKILL_GUIDES } from '../data';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/UI';

export default function SkillGap() {
  const [params] = useSearchParams();
  const { skillMap, settings, updateSettings } = useApp();
  const initialId = params.get('career') || settings.targetCareer || CAREERS[0].id;
  const [careerId, setCareerId] = useState(CAREERS.some((c) => c.id === initialId) ? initialId : CAREERS[0].id);

  const career = CAREERS.find((c) => c.id === careerId)!;
  const rows = career.skills.map((s) => {
    const current = skillMap[s.name] ?? 35; // gentle baseline when unassessed
    const gap = Math.max(0, s.required - current);
    const status = gap === 0 ? 'Strength' : gap <= 20 ? 'Close' : 'Priority Gap';
    return { ...s, current, gap, status, assessed: skillMap[s.name] !== undefined };
  });

  const avgGap = Math.round(rows.reduce((a, b) => a + b.gap, 0) / rows.length);
  const strengths = rows.filter((r) => r.gap === 0);
  const priorities = rows.filter((r) => r.gap > 0).sort((a, b) => b.gap - a.gap);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Benchmark Comparison"
        title="Skill Gap Analyzer"
        description="Compare your current demonstrated levels against a selected career’s required benchmarks to decide what to learn next."
        action={
          <select
            value={careerId}
            onChange={(e) => { setCareerId(e.target.value); updateSettings({ targetCareer: e.target.value }); }}
            className="input-dark w-auto min-w-[220px]"
            aria-label="Select target career"
          >
            {CAREERS.map((c) => (
              <option key={c.id} value={c.id}>{c.title} ({c.category})</option>
            ))}
          </select>
        }
      />

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400">Target Role</div>
          <div className="mt-1 font-display text-xl text-white">{career.title}</div>
          <div className="text-xs text-slate-500 mt-1">{career.category} pathway</div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400">Average Gap Remaining</div>
          <div className="mt-1 font-display text-3xl font-light text-sky-200 tabular">{avgGap}%</div>
          <div className="text-xs text-slate-500 mt-1">
            {Object.keys(skillMap).length ? 'Based on your saved results' : 'Showing baseline until assessed'}
          </div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400">Priority Skills to Grow</div>
          <div className="mt-1 font-display text-3xl font-light text-white tabular">{priorities.length}</div>
          <div className="text-xs text-slate-500 mt-1">{strengths.length} already at target level</div>
        </div>
      </div>

      {/* Comparison bars */}
      <div className="glass-panel p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>Current Level vs Required Benchmark</span>
          <span className="inline-flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-sky-300" /> Current</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-px bg-white/70" /> Required</span>
          </span>
        </div>

        <div className="space-y-6">
          {rows.map((r) => {
            const guide = SKILL_GUIDES[r.name];
            return (
              <div key={r.name} className="space-y-2 border-b border-white/[0.06] pb-5 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-white">{r.name}</span>
                  <span className="font-mono text-xs tabular text-slate-300">
                    Current {r.current}% <span className="text-slate-600">|</span> Required {r.required}%{' '}
                    <span className={r.gap === 0 ? 'text-emerald-300' : r.gap <= 20 ? 'text-sky-300' : 'text-amber-300'}>
                      · {r.status}
                    </span>
                  </span>
                </div>
                <div className="relative h-2.5 w-full rounded-full bg-white/[0.07]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-300 transition-all duration-500"
                    style={{ width: `${Math.min(100, r.current)}%` }}
                  />
                  <div
                    className="absolute -top-1 h-4 w-0.5 bg-white/90"
                    style={{ left: `${Math.min(100, r.required)}%` }}
                    title={`Required: ${r.required}%`}
                  />
                </div>
                <p className="text-xs text-slate-400">
                  {r.gap === 0
                    ? `Existing strength — maintain it by applying ${r.name} inside real portfolio projects.`
                    : `Gap of ${r.gap}%: ${guide?.improve || 'Practice progressively through weekly exercises and mini-projects.'}`}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-white/[0.07]">
          <Link to="/assessments" className="btn-outline text-xs">Refresh Assessment Scores</Link>
          <Link to="/roadmap" className="btn-primary text-xs">
            Open Learning Roadmap <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
