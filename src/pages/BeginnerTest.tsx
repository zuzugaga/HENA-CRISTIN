import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass, Search } from 'lucide-react';
import { BEGINNER_ACTIVITIES, CAREERS } from '../data';
import { useApp } from '../context/AppContext';
import { PageHeader, ProgressBar } from '../components/UI';

export default function BeginnerTest() {
  const navigate = useNavigate();
  const { addResult } = useApp();
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [picked, setPicked] = useState<number | null>(null);

  const activity = BEGINNER_ACTIVITIES[step];
  const progress = ((step + (picked !== null ? 1 : 0)) / BEGINNER_ACTIVITIES.length) * 100;

  const choose = (idx: number) => {
    setPicked(idx);
  };

  const next = () => {
    if (picked === null) return;
    const opt = activity.options[picked];
    const updated = {
      ...scores,
      [opt.skill]: (scores[opt.skill] || 42) + 32,
      [opt.secondary]: (scores[opt.secondary] || 38) + 22,
    };
    setScores(updated);
    setPicked(null);

    if (step < BEGINNER_ACTIVITIES.length - 1) {
      setStep((s) => s + 1);
    } else {
      const skillScores = Object.entries(updated)
        .map(([skill, val]) => ({ skill, score: Math.min(96, val) }))
        .sort((a, b) => b.score - a.score);
      const topSkill = skillScores[0]?.skill || 'Logical Thinking';
      const overallScore = Math.round(skillScores.reduce((a, b) => a + b.score, 0) / skillScores.length);
      const recommendedCareers = CAREERS
        .filter((c) => c.skills.some((sk) => sk.name === topSkill || sk.name === skillScores[1]?.skill))
        .map((c) => c.id);

      addResult({
        level: 'beginner',
        field: 'discovery',
        overallScore,
        topSkill,
        skillScores,
        recommendedCareers: recommendedCareers.length ? recommendedCareers.slice(0, 3) : ['fullstack', 'product-manager'],
      });
      navigate('/results');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <PageHeader
        eyebrow={`Discovery · Activity ${step + 1} of ${BEGINNER_ACTIVITIES.length}`}
        title="Hidden Skill Discovery"
        description="Explore interactive scenarios at your own pace. There are no wrong answers — results reflect discovered interests and demonstrated strengths."
      />

      <ProgressBar value={progress} label={`Progress`} sub={`${step + 1} / ${BEGINNER_ACTIVITIES.length}`} />

      <AnimatePresence mode="wait">
        <motion.div
          key={activity.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="glass-panel p-6 sm:p-8 space-y-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs text-sky-300 mb-2">
              <Compass className="h-4 w-4" /> {activity.subtitle}
            </div>
            <h2 className="font-display text-2xl font-light text-white">{activity.title}</h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-300">{activity.scenario}</p>
          </div>

          {activity.clues && (
            <div className="rounded-lg border border-sky-300/15 bg-sky-400/[0.04] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-sky-300 mb-1">
                <Search className="h-3.5 w-3.5" /> Clues observed in the room
              </div>
              {activity.clues.map((c) => (
                <p key={c} className="text-xs text-slate-300">· {c}</p>
              ))}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            {activity.options.map((opt, idx) => {
              const active = picked === idx;
              return (
                <button
                  key={opt.label}
                  onClick={() => choose(idx)}
                  className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                    active
                      ? 'border-sky-300/70 bg-sky-400/12 text-white'
                      : 'border-white/[0.08] bg-white/[0.02] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <div className="text-sm font-medium">{opt.label}</div>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{opt.detail}</p>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <button onClick={next} disabled={picked === null} className="btn-primary">
              {step < BEGINNER_ACTIVITIES.length - 1 ? 'Next Activity' : 'Reveal My Strengths'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
