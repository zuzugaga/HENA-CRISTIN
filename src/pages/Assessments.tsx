import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, Zap, Code2, Briefcase } from 'lucide-react';
import { FIELDS, FieldId, LevelId } from '../data';
import { PageHeader } from '../components/UI';

const LEVELS: {
  id: LevelId; title: string; subtitle: string; icon: typeof Sparkles; details: string[];
}[] = [
  {
    id: 'beginner', title: 'Beginner', subtitle: 'Hidden Skill Discovery', icon: Sparkles,
    details: ['No subject exams or coding jargon', '4 interactive mystery, design & choice activities', 'Surfaces discovered interests & demonstrated strengths'],
  },
  {
    id: 'intermediate', title: 'Intermediate', subtitle: 'Knowledge Assessment', icon: Layers,
    details: ['10 adaptive MCQs (Easy → Medium → Difficult)', '3 coding tasks (IT) or 3 practical case tasks (Non-IT)', 'Clear feedback & difficulty progression'],
  },
  {
    id: 'advanced', title: 'Advanced', subtitle: 'Expertise Assessment', icon: Zap,
    details: ['10 deep conceptual & scenario MCQs', '5 advanced coding or strategic case challenges', 'Built to highlight proficiency & growth areas'],
  },
];

export default function Assessments() {
  const navigate = useNavigate();
  const [level, setLevel] = useState<LevelId | null>(null);
  const [field, setField] = useState<FieldId | null>(null);

  const launch = () => {
    if (!level) return;
    if (level === 'beginner') {
      navigate('/assessments/beginner');
    } else if (field) {
      navigate(`/assessments/${level}/${field}`);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Three Levels"
        title="Tests & Assessments"
        description="Choose the track that matches where you are today. Intermediate and Advanced tracks adapt difficulty live as you answer."
      />

      {/* Step 1: Level */}
      <div className="grid gap-5 md:grid-cols-3">
        {LEVELS.map((lv) => {
          const Icon = lv.icon;
          const active = level === lv.id;
          return (
            <button
              key={lv.id}
              onClick={() => { setLevel(lv.id); if (lv.id === 'beginner') setField(null); }}
              className={`text-left glass-panel p-6 transition-all cursor-pointer ${
                active ? 'border-sky-300/70 bg-sky-400/10 shadow-[0_0_28px_rgba(56,189,248,0.14)]' : 'hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`h-5 w-5 ${active ? 'text-sky-300' : 'text-slate-400'}`} strokeWidth={1.5} />
                <span className="text-[11px] font-mono text-slate-400">{active ? 'Selected' : 'Select'}</span>
              </div>
              <h2 className="font-display text-xl font-light text-white">{lv.title}</h2>
              <p className="text-xs text-sky-300/90 mt-0.5">{lv.subtitle}</p>
              <ul className="mt-4 space-y-2 text-xs text-slate-400">
                {lv.details.map((d) => (
                  <li key={d} className="leading-relaxed">· {d}</li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      {/* Step 2: Field Selection (for Intermediate & Advanced) */}
      {level && level !== 'beginner' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="space-y-4 pt-4 border-t border-white/[0.07]"
        >
          <div>
            <h2 className="font-display text-lg font-light text-white">Choose Your Career Field</h2>
            <p className="text-xs text-slate-400 mt-1">Sample questions adapt across IT (with code editor) and Non-IT (with practical case tasks).</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {FIELDS.map((f) => {
              const active = field === f.id;
              const Icon = f.group === 'IT' ? Code2 : Briefcase;
              return (
                <button
                  key={f.id}
                  onClick={() => setField(f.id)}
                  className={`text-left glass-panel p-6 transition-all cursor-pointer ${
                    active ? 'border-sky-300/70 bg-sky-400/10' : 'hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4 text-sky-300" /> {f.group} Track
                    </span>
                    <span className="font-mono">{active ? 'Ready' : 'Choose'}</span>
                  </div>
                  <h3 className="font-display text-lg text-white font-light">{f.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{f.tagline}</p>
                  <div className="mt-4 text-[11px] text-slate-500">{f.skills.join(' · ')}</div>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-slate-500">
          {level === 'beginner'
            ? 'Beginner discovery is ready to start — no technical background needed.'
            : level && field
            ? `Ready: ${level} · ${FIELDS.find((f) => f.id === field)?.name}`
            : 'Select a level (and field for Intermediate / Advanced) to begin.'}
        </p>
        <button
          onClick={launch}
          disabled={!level || (level !== 'beginner' && !field)}
          className="btn-primary"
        >
          Start Assessment <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
