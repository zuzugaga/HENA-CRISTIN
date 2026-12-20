import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREERS, ROADMAP_PHASES } from '../data';
import { PageHeader, ProgressBar } from '../components/UI';

export default function Profile() {
  const { user, results, setActiveResultId, completedRoadmap, skillMap, settings } = useApp();
  const navigate = useNavigate();

  const totalItems = ROADMAP_PHASES.reduce((s, p) => s + p.items.length, 0);
  const topSkills = Object.entries(skillMap).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const targetCareer = CAREERS.find((c) => c.id === settings.targetCareer);

  const openResult = (id: string) => {
    setActiveResultId(id);
    navigate('/results');
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Account & Progress"
        title="Your Profile"
        description="Review saved assessment history, strongest demonstrated skills, and learning roadmap progress."
      />

      <div className="glass-panel p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6">
        {user?.photoURL && (
          <img src={user.photoURL} alt={user.displayName} className="h-20 w-20 rounded-full border border-sky-300/40 shrink-0" />
        )}
        <div className="space-y-1 flex-1">
          <h2 className="font-display text-2xl font-light text-white">{user?.displayName || 'Alex Lin'}</h2>
          <p className="text-sm text-slate-400">{user?.email || 'alex.lin@example.com'}</p>
          <p className="text-xs text-sky-300 pt-1">
            Target Career: {targetCareer?.title || 'Full-Stack Developer'} · Demo Google Account
          </p>
        </div>
        <Link to="/settings" className="btn-outline text-xs">Edit Preferences</Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 glass-panel p-6 space-y-5">
          <h3 className="font-display text-base font-light text-white">Roadmap & Highlights</h3>
          <ProgressBar
            value={(completedRoadmap.length / totalItems) * 100}
            label="Completed Learning Activities"
            sub={`${completedRoadmap.length}/${totalItems}`}
          />
          <div className="pt-3 border-t border-white/[0.07] space-y-3">
            <div className="text-xs text-slate-400">Highest-Rated Skills</div>
            {topSkills.length > 0 ? (
              topSkills.map(([skill, score]) => (
                <div key={skill} className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-2 text-slate-200">
                    <Award className="h-3.5 w-3.5 text-sky-300" /> {skill}
                  </span>
                  <span className="font-mono text-xs text-sky-300 tabular">{score}%</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500">Complete an assessment to populate your top skills.</p>
            )}
          </div>
          <div className="pt-3 border-t border-white/[0.07] flex items-center gap-2 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4" /> Progress saved automatically in localStorage
          </div>
        </div>

        <div className="lg:col-span-7 glass-panel p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-light text-white">Assessment History</h3>
            <Link to="/assessments" className="text-xs text-sky-300 hover:text-white">New assessment</Link>
          </div>
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              No assessments completed yet.
              <div className="mt-4">
                <Link to="/assessments" className="btn-primary text-xs py-2 px-5">
                  Start Discovery <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.07]">
              {results.map((r) => (
                <div key={r.id} className="flex flex-wrap items-center justify-between gap-4 py-3.5">
                  <div>
                    <div className="text-sm text-white capitalize">
                      {r.level} · <span className="text-sky-200">{r.topSkill}</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 tabular">
                      {r.date} · Score {r.overallScore}%
                    </div>
                  </div>
                  <button onClick={() => openResult(r.id)} className="btn-outline text-xs py-1.5 px-3.5">
                    Reopen Report <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
