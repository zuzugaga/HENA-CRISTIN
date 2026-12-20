import { useState } from 'react';
import { Search, MapPin, Briefcase, ExternalLink } from 'lucide-react';
import { JOBS, JobListing } from '../data';
import { PageHeader } from '../components/UI';

export default function Jobs() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');
  const [level, setLevel] = useState('All');
  const [location, setLocation] = useState('All');
  const [applied, setApplied] = useState<string[]>([]);

  const locations = ['All', ...Array.from(new Set(JOBS.map((j) => j.location)))];
  const filtered = JOBS.filter((j) => {
    const q = query.trim().toLowerCase();
    return (
      (cat === 'All' || j.category === cat) &&
      (level === 'All' || j.level === level) &&
      (location === 'All' || j.location === location) &&
      (!q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.some((s) => s.toLowerCase().includes(q)))
    );
  });

  const handleApply = (job: JobListing) => {
    if (!applied.includes(job.id)) setApplied((a) => [...a, job.id]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Demo Opportunities"
        title="Jobs & Internships"
        description="Every opportunity below is a Sample listing created for prototype exploration — not a real live vacancy."
      />

      <div className="grid gap-3 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search role, company or skill…" className="input-dark pl-10" />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="input-dark md:col-span-2" aria-label="Category filter">
          <option value="All">All Tracks</option>
          <option value="IT">IT</option>
          <option value="Non-IT">Non-IT</option>
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value)} className="input-dark md:col-span-2" aria-label="Experience filter">
          <option value="All">All Levels</option>
          <option value="Internship">Internship</option>
          <option value="Entry">Entry</option>
          <option value="Mid">Mid</option>
        </select>
        <select value={location} onChange={(e) => setLocation(e.target.value)} className="input-dark md:col-span-3" aria-label="Location filter">
          {locations.map((loc) => <option key={loc} value={loc}>{loc === 'All' ? 'All Locations' : loc}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel p-10 text-center text-sm text-slate-400">
          No sample listings match these filters.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((job) => {
            const saved = applied.includes(job.id);
            return (
              <div key={job.id} className="glass-panel p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400">
                    <span className="text-amber-300/90">Sample listing</span>
                    <span>·</span>
                    <span>{job.category}</span>
                    <span>·</span>
                    <span>{job.level}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location} ({job.type})</span>
                  </div>
                  <h2 className="font-display text-xl font-light text-white">{job.title}</h2>
                  <div className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <Briefcase className="h-3.5 w-3.5 text-sky-300" /> {job.company}
                  </div>
                  <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">{job.summary}</p>
                  <div className="text-[11px] text-slate-500">Required: {job.skills.join(' · ')}</div>
                </div>
                <button
                  onClick={() => handleApply(job)}
                  className={saved ? 'btn-outline border-emerald-400/50 text-emerald-300' : 'btn-primary'}
                >
                  {saved ? 'Saved (Demo)' : 'Apply (Demo)'} {!saved && <ExternalLink className="h-3.5 w-3.5" />}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
