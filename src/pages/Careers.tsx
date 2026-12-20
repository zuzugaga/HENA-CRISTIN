import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, X, GraduationCap, Wrench } from 'lucide-react';
import { CAREERS, Career } from '../data';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/UI';

export default function Careers() {
  const [params] = useSearchParams();
  const { activeResult } = useApp();
  const recParam = params.get('rec');
  const recIds = useMemo(
    () => (recParam ? recParam.split(',') : activeResult?.recommendedCareers || []),
    [recParam, activeResult]
  );

  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'All' | 'IT' | 'Non-IT' | 'Recommended'>(recParam ? 'Recommended' : 'All');
  const [selected, setSelected] = useState<Career | null>(null);

  const filtered = CAREERS.filter((c) => {
    const matchCat =
      cat === 'All' ? true : cat === 'Recommended' ? recIds.includes(c.id) : c.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ = !q || c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q) || c.skills.some((s) => s.name.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="IT & Non-IT Pathways"
        title="Career Explorer"
        description="Search roles, inspect required skills and tools, and compare matches based on your assessment results."
      />

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Search career or skill…" className="input-dark pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'IT', 'Non-IT', ...(recIds.length ? ['Recommended'] : [])] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setCat(tab as typeof cat)}
              className={`rounded-lg px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                cat === tab ? 'bg-sky-400/20 text-white border border-sky-300/35' : 'text-slate-400 border border-white/[0.08] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel p-10 text-center text-sm text-slate-400">
          No careers match that filter. Try clearing the search query.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => {
            const isRec = recIds.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className="text-left glass-panel p-6 flex flex-col justify-between group transition-colors hover:border-sky-300/40 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3">
                    <span>{c.category}</span>
                    {isRec && <span className="text-sky-300">Recommended</span>}
                  </div>
                  <h2 className="font-display text-xl font-light text-white group-hover:text-sky-200 transition-colors">{c.title}</h2>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">{c.summary}</p>
                  <div className="mt-4 text-[11px] text-slate-500">
                    {c.skills.slice(0, 3).map((s) => s.name).join(' · ')}
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs text-sky-300">
                  <span>View details</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Career Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
              className="glass-panel max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8 relative space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setSelected(null)} aria-label="Close detail" className="absolute right-4 top-4 btn-ghost p-2">
                <X className="h-4 w-4" />
              </button>
              <div>
                <div className="text-xs text-sky-300 mb-1">{selected.category} Career Path</div>
                <h2 className="font-display text-2xl sm:text-3xl font-light text-white">{selected.title}</h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{selected.summary}</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 text-sm">
                <div className="border-t border-white/[0.08] pt-3">
                  <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                    <GraduationCap className="h-3.5 w-3.5" /> Education
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{selected.education}</p>
                </div>
                <div className="border-t border-white/[0.08] pt-3">
                  <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                    <Wrench className="h-3.5 w-3.5" /> Tools & Technologies
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{selected.tools.join(' · ')}</p>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-2">Core Responsibilities</div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selected.responsibilities.map((r) => <li key={r}>· {r}</li>)}
                </ul>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-2">Skill Benchmarks</div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300 tabular">
                  {selected.skills.map((s) => (
                    <span key={s.name}>{s.name}: <strong className="text-sky-300 font-mono">{s.required}%</strong></span>
                  ))}
                </div>
              </div>
              <div className="text-xs text-slate-400 border-t border-white/[0.08] pt-4 flex flex-wrap items-center justify-between gap-4">
                <span>Outlook: {selected.outlook}</span>
                <Link to={`/skill-gap?career=${selected.id}`} className="btn-primary py-2 px-5 text-xs">
                  Analyze My Skill Gap <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
