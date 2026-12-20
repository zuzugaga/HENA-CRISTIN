import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle, Send } from 'lucide-react';
import {
  CAREERS, Difficulty, FIELDS, FieldId, MCQ, MCQ_BANK, PRACTICAL_TASKS,
} from '../data';
import { useApp } from '../context/AppContext';
import { evaluateCaseMock, runCodeMock, RunResult } from '../services/api';
import { DifficultyBadge, PageHeader, ProgressBar } from '../components/UI';
import CodeEditor from '../components/CodeEditor';

const DIFF_ORDER: Difficulty[] = ['Easy', 'Medium', 'Difficult'];
const TOTAL_MCQS = 10;

const pickNextMcq = (pool: MCQ[], used: Set<string>, target: Difficulty): MCQ => {
  const candidates = pool.filter((q) => !used.has(q.id));
  return (
    candidates.find((q) => q.difficulty === target) ||
    candidates[0]
  );
};

// Shared adaptive assessment component powering BOTH Intermediate (3 tasks) and Advanced (5 tasks)
export default function AdaptiveTest({ level }: { level: 'intermediate' | 'advanced' }) {
  const { fieldId } = useParams<{ fieldId: string }>();
  const navigate = useNavigate();
  const { addResult } = useApp();

  const field: FieldId = fieldId === 'business' ? 'business' : 'software';
  const fieldInfo = FIELDS.find((f) => f.id === field)!;
  const isIT = fieldInfo.group === 'IT';
  const mcqPool = MCQ_BANK[field][level];
  const tasks = PRACTICAL_TASKS[field][level];

  const [phase, setPhase] = useState<'mcq' | 'task'>('mcq');
  const [usedIds, setUsedIds] = useState<Set<string>>(() => new Set([mcqPool[0].id]));
  const [currentMcq, setCurrentMcq] = useState<MCQ>(mcqPool[0]);
  const [qNum, setQNum] = useState(1);
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [pathLog, setPathLog] = useState<{ q: number; difficulty: Difficulty; correct: boolean }[]>([]);
  const [skillTallies, setSkillTallies] = useState<Record<string, { ok: number; total: number }>>({});
  const [mcqCorrect, setMcqCorrect] = useState(0);

  // Task phase state
  const [taskIdx, setTaskIdx] = useState(0);
  const [lang, setLang] = useState<'python' | 'javascript'>('python');
  const [code, setCode] = useState(() => tasks[0].starterPy || '');
  const [caseText, setCaseText] = useState('');
  const [taskOutput, setTaskOutput] = useState<RunResult | null>(null);
  const [taskBusy, setTaskBusy] = useState(false);
  const [taskPassed, setTaskPassed] = useState(0);
  const [taskSubmitted, setTaskSubmitted] = useState(false);

  const currentTask = tasks[taskIdx];
  const totalSteps = TOTAL_MCQS + tasks.length;
  const doneSteps = phase === 'mcq' ? qNum - 1 + (answered ? 1 : 0) : TOTAL_MCQS + taskIdx + (taskSubmitted ? 1 : 0);

  const nextDifficulty = (cur: Difficulty, correct: boolean): Difficulty => {
    const idx = DIFF_ORDER.indexOf(cur);
    return DIFF_ORDER[Math.max(0, Math.min(2, idx + (correct ? 1 : -1)))];
  };

  const confirmAnswer = () => {
    if (selectedOpt === null || answered) return;
    const correct = selectedOpt === currentMcq.answer;
    setAnswered(true);
    if (correct) setMcqCorrect((c) => c + 1);
    setPathLog((log) => [...log, { q: qNum, difficulty: currentMcq.difficulty, correct }]);
    setSkillTallies((prev) => {
      const cur = prev[currentMcq.skill] || { ok: 0, total: 0 };
      return { ...prev, [currentMcq.skill]: { ok: cur.ok + (correct ? 1 : 0), total: cur.total + 1 } };
    });
  };

  const goNextMcq = () => {
    if (qNum >= TOTAL_MCQS) {
      setPhase('task');
      setTaskIdx(0);
      setCode(tasks[0].starterPy || '');
      setCaseText('');
      setTaskOutput(null);
      setTaskSubmitted(false);
      return;
    }
    const target = nextDifficulty(difficulty, selectedOpt === currentMcq.answer);
    const nextQ = pickNextMcq(mcqPool, usedIds, target);
    const nextUsed = new Set(usedIds);
    nextUsed.add(nextQ.id);
    setUsedIds(nextUsed);
    setDifficulty(nextQ.difficulty);
    setCurrentMcq(nextQ);
    setQNum((n) => n + 1);
    setSelectedOpt(null);
    setAnswered(false);
  };

  const switchLang = (l: 'python' | 'javascript') => {
    setLang(l);
    setCode(l === 'python' ? currentTask.starterPy || '' : currentTask.starterJs || '');
    setTaskOutput(null);
  };

  const runOrSubmitTask = async (isSubmit: boolean) => {
    setTaskBusy(true);
    const res = isIT
      ? await runCodeMock(code, currentTask.sampleOut, isSubmit)
      : await evaluateCaseMock(caseText, currentTask.keywords || []);
    setTaskOutput(res);
    setTaskBusy(false);
    if (isSubmit && !taskSubmitted) {
      setTaskSubmitted(true);
      if (res.passed) setTaskPassed((c) => c + 1);
      setSkillTallies((prev) => {
        const cur = prev[currentTask.skill] || { ok: 0, total: 0 };
        return { ...prev, [currentTask.skill]: { ok: cur.ok + (res.passed ? 1 : 0), total: cur.total + 1 } };
      });
    }
  };

  const nextTask = () => {
    if (taskIdx < tasks.length - 1) {
      const ni = taskIdx + 1;
      setTaskIdx(ni);
      setCode(lang === 'python' ? tasks[ni].starterPy || '' : tasks[ni].starterJs || '');
      setCaseText('');
      setTaskOutput(null);
      setTaskSubmitted(false);
      return;
    }
    const skillScores = Object.entries(skillTallies)
      .map(([skill, t]) => ({ skill, score: Math.max(35, Math.round((t.ok / t.total) * 100)) }))
      .sort((a, b) => b.score - a.score);
    const mcqPct = (mcqCorrect / TOTAL_MCQS) * 100;
    const taskPct = (taskPassed / tasks.length) * 100;
    const overallScore = Math.round(mcqPct * 0.65 + taskPct * 0.35);
    const topSkill = skillScores[0]?.skill || fieldInfo.skills[0];
    const recommendedCareers = CAREERS.filter((c) => c.field === field).map((c) => c.id);

    addResult({
      level,
      field,
      overallScore,
      mcqScore: mcqCorrect,
      mcqTotal: TOTAL_MCQS,
      taskScore: taskPassed,
      taskTotal: tasks.length,
      topSkill,
      skillScores,
      recommendedCareers,
      pathLog,
    });
    navigate('/results');
  };

  const pathLabel = useMemo(
    () => pathLog.slice(-4).map((p) => `${p.difficulty} ${p.correct ? '✓' : '×'}`).join(' → '),
    [pathLog]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${level === 'intermediate' ? 'Intermediate' : 'Advanced'} · ${fieldInfo.name}`}
        title={phase === 'mcq' ? `Adaptive Knowledge Check` : isIT ? 'Coding Challenges' : 'Practical Case Tasks'}
        description={phase === 'mcq'
          ? `Part A: 10 non-repeating MCQs. Correct answers raise difficulty; misses adjust it gently.`
          : `Part B: ${tasks.length} ${isIT ? 'simulated coding tasks' : 'scenario-based case tasks'} calibrated for ${level} level.`}
      />

      <div className="space-y-2.5">
        <ProgressBar
          value={(doneSteps / totalSteps) * 100}
          label={phase === 'mcq' ? `Part A · Question ${qNum} of ${TOTAL_MCQS}` : `Part B · Task ${taskIdx + 1} of ${tasks.length}`}
          sub={`${Math.round((doneSteps / totalSteps) * 100)}%`}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <DifficultyBadge level={phase === 'mcq' ? currentMcq.difficulty : currentTask.difficulty} />
          {pathLabel && (
            <span className="font-mono text-[11px] text-slate-400">Adaptive path: {pathLabel}</span>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {phase === 'mcq' ? (
          <motion.div
            key={currentMcq.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="glass-panel p-6 sm:p-8 space-y-6"
          >
            <div>
              <div className="text-xs text-slate-500 mb-2">Skill focus: {currentMcq.skill}</div>
              <h2 className="font-display text-xl font-light text-white leading-snug">{currentMcq.q}</h2>
            </div>

            <div className="grid gap-3">
              {currentMcq.options.map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const isRight = idx === currentMcq.answer;
                let style = 'border-white/[0.08] bg-white/[0.02] text-slate-200 hover:border-white/25';
                if (answered) {
                  if (isRight) style = 'border-emerald-400/60 bg-emerald-500/10 text-emerald-100';
                  else if (isSelected) style = 'border-rose-400/60 bg-rose-500/10 text-rose-100';
                } else if (isSelected) {
                  style = 'border-sky-300/70 bg-sky-400/12 text-white';
                }
                return (
                  <button
                    key={opt}
                    onClick={() => !answered && setSelectedOpt(idx)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm transition-all cursor-pointer ${style}`}
                  >
                    <span>{opt}</span>
                    {answered && isRight && <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />}
                    {answered && isSelected && !isRight && <XCircle className="h-4 w-4 text-rose-300 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-4 text-xs text-slate-300 leading-relaxed">
                <strong className={selectedOpt === currentMcq.answer ? 'text-emerald-300' : 'text-amber-300'}>
                  {selectedOpt === currentMcq.answer ? 'Correct.' : 'Not quite.'}
                </strong>{' '}
                {currentMcq.explain}{' '}
                {qNum < TOTAL_MCQS && (
                  <span className="text-sky-300">
                    Next question adjusts to {nextDifficulty(difficulty, selectedOpt === currentMcq.answer)}.
                  </span>
                )}
              </div>
            )}

            <div className="flex justify-end">
              {!answered ? (
                <button onClick={confirmAnswer} disabled={selectedOpt === null} className="btn-primary">
                  Check Answer
                </button>
              ) : (
                <button onClick={goNextMcq} className="btn-primary">
                  {qNum < TOTAL_MCQS ? 'Next Question' : `Continue to ${isIT ? 'Coding' : 'Case'} Tasks`}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={currentTask.id}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="space-y-5"
          >
            <div className="glass-panel p-6 space-y-3">
              <div className="text-xs text-sky-300">{currentTask.skill}</div>
              <h2 className="font-display text-xl font-light text-white">{currentTask.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{currentTask.prompt}</p>
              <div className="grid gap-3 pt-2 sm:grid-cols-2 text-xs">
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <div className="text-slate-500 mb-1">Sample Input / Context</div>
                  <div className="font-mono text-slate-200">{currentTask.sampleIn}</div>
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <div className="text-slate-500 mb-1">Expected Output / Criteria</div>
                  <div className="font-mono text-slate-200">{currentTask.sampleOut}</div>
                </div>
              </div>
            </div>

            {isIT ? (
              <CodeEditor
                lang={lang}
                onLangChange={switchLang}
                value={code}
                onChange={setCode}
                onRun={() => runOrSubmitTask(false)}
                onSubmit={() => runOrSubmitTask(true)}
                busy={taskBusy}
                output={taskOutput}
              />
            ) : (
              <div className="glass-panel p-6 space-y-4">
                <textarea
                  rows={6}
                  value={caseText}
                  onChange={(e) => setCaseText(e.target.value)}
                  placeholder="Write your practical recommendation, key assumptions, and next step…"
                  className="input-dark resize-y"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Mock frontend evaluation until backend AI reviewer is connected.</span>
                  <button onClick={() => runOrSubmitTask(true)} disabled={taskBusy} className="btn-primary py-2 px-5 text-xs">
                    <Send className="h-3.5 w-3.5" /> {taskBusy ? 'Evaluating…' : 'Submit Response'}
                  </button>
                </div>
                {taskOutput && (
                  <div className={`rounded-lg border border-white/[0.08] bg-white/[0.03] p-3.5 text-xs ${taskOutput.passed ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {taskOutput.output}
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end">
              <button onClick={nextTask} disabled={!taskSubmitted} className="btn-primary">
                {taskIdx < tasks.length - 1 ? 'Next Task' : 'View Results & Skill Report'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
