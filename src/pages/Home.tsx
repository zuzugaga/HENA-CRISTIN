import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, Compass, ChartColumn, Route, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREERS, ROADMAP_PHASES } from '../data';
import { ProgressBar } from '../components/UI';

export default function Home() {
  const { user, results, activeResult, completedRoadmap, skillMap } = useApp();
  const totalRoadmapItems = ROADMAP_PHASES.reduce((s, p) => s + p.items.length, 0);
  const roadmapPct = Math.round((completedRoadmap.length / totalRoadmapItems) * 100);
  const topSkills = Object.entries(skillMap).sort((a, b) => b[1] - a[1]).slice(0, 4);

  const quickActions = [
    { to: '/assessments', icon: ClipboardCheck, label: 'Start Assessment', sub: 'Beginner, Intermediate or Advanced' },
    { to: '/careers', icon: Compass, label: 'Career Explorer', sub: `${CAREERS.length} curated IT & non-IT roles` },
    { to: '/skill-gap', icon: ChartColumn, label: 'Skill Gap Analyzer', sub: 'Compare current vs required levels' },
    { to: '/roadmap', icon: Route, label: 'Learning Roadmap', sub: `${completedRoadmap.length}/${totalRoadmapItems} activities done` },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-white/[0.07] pb-7">
        <div className="eyebrow mb-3"><span className="h-px w-6 bg-sky-300/60" />Career Dashboard</div>
        <h1 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-white">
          Hello, <span className="sky-text">{user?.displayName || 'Explorer'}</span>
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm sm:text-[15px] text-slate-400">
          Discover your potential. Understand your skills. Build your future.
        </p>
      </div>

      {/* Summary metrics */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400">Assessments Completed</div>
          <div className="mt-2 font-display text-3xl font-light text-white tabular">{results.length}</div>
          <div className="mt-1 text-xs text-slate-500">
            {activeResult ? `Latest: ${activeResult.level}` : 'None taken yet'}
          </div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400">Strongest Demonstrated Skill</div>
          <div className="mt-2 font-display text-2xl font-light text-sky-200 truncate">
            {activeResult?.topSkill || 'Not discovered yet'}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {activeResult ? `Overall score ${activeResult.overallScore}%` : 'Take Beginner discovery to start'}
          </div>
        </div>
        <div className="glass-panel p-5">
          <div className="text-xs text-slate-400 mb-2">Learning Roadmap Progress</div>
          <div className="font-display text-3xl font-light text-white tabular mb-3">{roadmapPct}%</div>
          <ProgressBar value={roadmapPct} />
        </div>
      </div>

      {/* Main grid */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-lg font-light text-white">Continue Your Journey</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {quickActions.map(({ to, icon: Icon, label, sub }) => (
              <Link key={to} to={to} className="glass-panel p-5 group transition-colors hover:border-sky-300/35">
                <Icon className="h-5 w-5 text-sky-300 mb-4" strokeWidth={1.4} />
                <div className="flex items-center justify-between">
                  <span className="font-display text-[15px] text-white">{label}</span>
                  <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-sky-300 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="mt-1 text-xs text-slate-400">{sub}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 glass-panel p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg font-light text-white">Top Skills Snapshot</h2>
            {activeResult && (
              <Link to="/results" className="text-xs text-sky-300 hover:text-white">Full report</Link>
            )}
          </div>
          {topSkills.length > 0 ? (
            <div className="space-y-4 flex-1">
              {topSkills.map(([skill, score]) => (
                <ProgressBar key={skill} label={skill} value={score} />
              ))}
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-center py-6">
              <Award className="h-8 w-8 text-sky-300/70 mb-3" strokeWidth={1.3} />
              <p className="text-sm text-slate-300">No skill snapshot yet</p>
              <p className="mt-1 text-xs text-slate-500 max-w-xs">
                Finish one quick discovery or adaptive assessment to unlock your personal strengths chart.
              </p>
              <Link to="/assessments" className="btn-primary mt-5 py-2 px-5 text-xs">
                Take First Assessment <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
