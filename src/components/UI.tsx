import { useEffect, useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Sparkles, Compass, BarChart3, Route } from 'lucide-react';
import { Difficulty } from '../data';

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-sky-300" aria-hidden="true">
        <path
          d="M20.5 4.2C14.8 4.4 9.5 7.4 6.2 12.2c-1.1 1.6-1.9 3.4-2.2 5.2 2.4-1.3 4.8-2 7.2-2.2 4.1-.3 7.3-2.6 8.5-6.2.4-1.3.7-3 .8-4.8Z"
          stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"
        />
        <path d="M4 20c2.2-3.4 6.2-6.8 11.4-9.1" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" opacity="0.7" />
      </svg>
      {!compact && (
        <span className="font-display text-[15px] font-light uppercase tracking-[0.34em] text-white">
          Aurora
        </span>
      )}
    </span>
  );
}

export function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export function PageHeader({ eyebrow, title, description, action }: {
  eyebrow: string; title: string; description?: string; action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/[0.07] pb-6">
      <div>
        <div className="eyebrow mb-2.5">
          <span className="h-px w-6 bg-sky-300/60" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-light tracking-tight text-white">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-slate-400 leading-relaxed">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ProgressBar({ value, label, sub }: { value: number; label?: string; sub?: string }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div>
      {(label || sub) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-slate-300">{label}</span>
          <span className="tabular font-mono text-sky-300">{sub ?? `${clamped}%`}</span>
        </div>
      )}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: clamped / 100 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
          className="h-full w-full rounded-full bg-gradient-to-r from-sky-500 via-sky-300 to-white"
        />
      </div>
    </div>
  );
}

export function DifficultyBadge({ level }: { level: Difficulty }) {
  const color = level === 'Easy' ? 'text-emerald-300' : level === 'Medium' ? 'text-sky-300' : 'text-amber-300';
  return (
    <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${color}`}>
      Difficulty: {level}
    </span>
  );
}

export function AnimatedCounter({ value, suffix = '%' }: { value: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / 850);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className="tabular">{n}{suffix}</span>;
}

const STEPS = [
  { icon: Sparkles, title: 'Discover or Choose a Track', desc: 'Start with playful Beginner discovery scenarios or pick Software Development / Business & Strategy.' },
  { icon: BarChart3, title: 'Adaptive Assessment Flow', desc: 'Intermediate and Advanced tracks adjust Easy → Medium → Difficult live, paired with coding or case tasks.' },
  { icon: Compass, title: 'Recognize Core Strengths', desc: 'See your highest-rated skill, visual charts, and plain-language guidance on where to apply it.' },
  { icon: Route, title: 'Close Gaps & Explore Roles', desc: 'Follow your roadmap, compare skill gaps, tailor your resume, and browse sample IT and non-IT listings.' },
];

export function HowItWorksModal({ open, onClose, onStart }: {
  open: boolean; onClose: () => void; onStart: () => void;
}) {
  const [step, setStep] = useState(0);
  useEffect(() => { if (open) setStep(0); }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040A]/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel w-full max-w-xl p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} aria-label="Close walkthrough" className="absolute right-4 top-4 btn-ghost p-2">
              <X className="h-4 w-4" />
            </button>
            <div className="eyebrow mb-3"><span className="h-px w-6 bg-sky-300/60" />Interactive Walkthrough</div>
            <h2 className="font-display text-2xl font-light text-white mb-6">How Aurora Works</h2>

            <div className="flex gap-2 mb-6">
              {STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStep(i)}
                  className={`h-1 flex-1 rounded-full transition-colors cursor-pointer ${i <= step ? 'bg-sky-300' : 'bg-white/10'}`}
                  aria-label={`Step ${i + 1}`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
                className="min-h-[120px]"
              >
                {(() => {
                  const Icon = STEPS[step].icon;
                  return (
                    <>
                      <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-sky-300/30 bg-sky-400/10 text-sky-300">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-display text-lg font-normal text-white">
                        0{step + 1}. {STEPS[step].title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">{STEPS[step].desc}</p>
                    </>
                  );
                })()}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/[0.08]">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="btn-ghost disabled:opacity-30"
              >
                Previous
              </button>
              {step < STEPS.length - 1 ? (
                <button onClick={() => setStep((s) => s + 1)} className="btn-outline">
                  Next Step <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button onClick={() => { onClose(); onStart(); }} className="btn-primary">
                  Continue with Google <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
