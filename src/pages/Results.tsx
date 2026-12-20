import { Link } from 'react-router-dom';
import {
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
} from 'recharts';
import { ArrowRight, Award, Compass, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREERS, SKILL_GUIDES } from '../data';
import { AnimatedCounter, PageHeader, ProgressBar } from '../components/UI';

export default function Results() {
  const { activeResult, results, setActiveResultId } = useApp();

  if (!activeResult) {
    return (
      <div className="glass-panel p-10 text-center max-w-lg mx-auto mt-10">
        <Award className="h-9 w-9 text-sky-300 mx-auto mb-3" strokeWidth={1.3} />
        <h1 className="font-display text-2xl font-light text-white">No Assessment Results Yet</h1>
        <p className="mt-2 text-sm text-slate-400">
          Complete a Beginner discovery or adaptive assessment to unlock your skill recognition report and charts.
        </p>
        <Link to="/assessments" className="btn-primary mt-6">
          Start an Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const topGuide = SKILL_GUIDES[activeResult.topSkill] || SKILL_GUIDES['Logical Thinking'];
  const strengths = activeResult.skillScores.slice(0, 2);
  const growth = activeResult.skillScores.slice(-2).reverse();
  const recommended = CAREERS.filter((c) => activeResult.recommendedCareers.includes(c.id));
  const levelFraming =
    activeResult.level === 'beginner'
      ? 'Discovered interests and demonstrated strengths from your scenario choices.'
      : activeResult.level === 'intermediate'
      ? 'Snapshot of your current knowledge, hands-on readiness, and growth gaps.'
      : 'Demonstrated proficiency across deeper scenarios and areas for continued mastery.';

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`${activeResult.level} Report · ${activeResult.date}`}
        title="Results & Skill Recognition"
        description={levelFraming}
        action={
          <Link to={`/careers?rec=${activeResult.recommendedCareers.join(',')}`} className="btn-primary">
            <Compass className="h-4 w-4" /> Explore My Career
          </Link>
        }
      />

      {/* Strongest Skill Celebration Banner */}
      <div className="glass-panel p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-br from-sky-500/12 via-[#070E1E]/80 to-[#070E1E]/60 border-sky-300/25">
        <div>
          <div className="inline-flex items-center gap-2 text-xs text-sky-300 mb-2">
            <Award className="h-4 w-4" /> Strongest Demonstrated Skill
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-light text-white">
            Congratulations! Your strongest demonstrated skill is{' '}
            <span className="sky-text">{activeResult.topSkill}</span>.
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-300">{topGuide.meaning} {topGuide.whyUseful}</p>
        </div>
        <div className="flex sm:flex-col items-center justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-8 shrink-0">
          <span className="text-xs text-slate-400">Overall Score</span>
          <span className="font-display text-5xl font-extralight text-white">
            <AnimatedCounter value={activeResult.overallScore} />
          </span>
        </div>
      </div>

      {/* Breakdown metrics */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400">Assessment Level</div>
          <div className="mt-1 font-display text-xl capitalize text-white">{activeResult.level}</div>
          <div className="text-xs text-slate-500 mt-1">Sample frontend scoring</div>
        </div>
        {activeResult.mcqTotal ? (
          <div className="glass-panel p-5">
            <div className="text-xs text-slate-400">MCQ Performance</div>
            <div className="mt-1 font-display text-2xl font-light text-white tabular">
              {activeResult.mcqScore}/{activeResult.mcqTotal}
            </div>
            <div className="text-xs text-slate-500 mt-1">Adaptive Easy → Difficult</div>
          </div>
        ) : (
          <div className="glass-panel p-5">
            <div className="text-xs text-slate-400">Activities Completed</div>
            <div className="mt-1 font-display text-2xl font-light text-white tabular">4 / 4</div>
            <div className="text-xs text-slate-500 mt-1">Hidden skill exploration</div>
          </div>
        )}
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400">
            {activeResult.taskTotal ? 'Practical / Coding Tasks' : 'Recommended Roles'}
          </div>
          <div className="mt-1 font-display text-2xl font-light text-white tabular">
            {activeResult.taskTotal ? `${activeResult.taskScore}/${activeResult.taskTotal}` : recommended.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {activeResult.taskTotal ? 'Simulated evaluation' : 'Matched to strengths'}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel p-6">
          <h3 className="font-display text-base font-light text-white mb-4">Skill Profile Radar</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={activeResult.skillScores}>
                <PolarGrid stroke="rgba(255,255,255,0.09)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Radar dataKey="score" stroke="#7dd3fc" fill="#38bdf8" fillOpacity={0.28} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6">
          <h3 className="font-display text-base font-light text-white mb-4">Skill Comparison</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeResult.skillScores} layout="vertical" margin={{ left: 10, right: 16 }}>
                <XAxis type="number" domain={[0, 100]} stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis type="category" dataKey="skill" width={115} stroke="#475569" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: '#070E1E', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {activeResult.skillScores.map((s, i) => (
                    <Cell key={s.skill} fill={i === 0 ? '#7dd3fc' : '#2563eb'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Plain-language skill recognition */}
      <div className="glass-panel p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-xs text-sky-300">
          <TrendingUp className="h-4 w-4" /> Understanding Your Strongest Skill: {topGuide.name}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-sm">
          {[
            ['Where it applies', topGuide.appliedIn],
            ['Careers that value it', topGuide.careers.join(', ')],
            ['How to keep improving', topGuide.improve],
            ['What to learn next', topGuide.nextStep],
            ['Top strengths', strengths.map((s) => `${s.skill} (${s.score}%)`).join(' · ')],
            ['Areas to grow', growth.map((s) => `${s.skill} (${s.score}%)`).join(' · ')],
          ].map(([title, copy]) => (
            <div key={title} className="border-t border-white/[0.07] pt-3">
              <div className="text-xs text-slate-500 mb-1">{title}</div>
              <p className="text-slate-200 leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended careers + individual bars */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 glass-panel p-6 space-y-4">
          <h3 className="font-display text-base font-light text-white">Individual Skill Scores</h3>
          {activeResult.skillScores.map((sk) => (
            <ProgressBar key={sk.skill} label={sk.skill} value={sk.score} />
          ))}
        </div>
        <div className="lg:col-span-6 glass-panel p-6 space-y-4">
          <h3 className="font-display text-base font-light text-white">Recommended Careers</h3>
          {recommended.map((c) => (
            <Link key={c.id} to={`/skill-gap?career=${c.id}`} className="block border-b border-white/[0.07] pb-3 group">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white group-hover:text-sky-200">{c.title}</span>
                <span className="text-xs text-slate-500">{c.category}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{c.summary}</p>
            </Link>
          ))}
          <Link to={`/careers?rec=${activeResult.recommendedCareers.join(',')}`} className="btn-outline w-full mt-2">
            Explore My Career <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* History switcher */}
      {results.length > 1 && (
        <div className="pt-4 border-t border-white/[0.07]">
          <div className="text-xs text-slate-400 mb-3">Previous Assessments</div>
          <div className="flex flex-wrap gap-2">
            {results.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveResultId(r.id)}
                className={`rounded-lg px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                  r.id === activeResult.id ? 'border-sky-300/60 bg-sky-400/10 text-white' : 'border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {r.level} · {r.topSkill} · {r.overallScore}% ({r.date})
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
