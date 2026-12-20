import { useState } from 'react';
import { RotateCcw, Check } from 'lucide-react';
import { CAREERS } from '../data';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/UI';

export default function Settings() {
  const { settings, updateSettings, resetAllData } = useApp();
  const [savedNote, setSavedNote] = useState(false);

  const flashSaved = () => {
    setSavedNote(true);
    setTimeout(() => setSavedNote(false), 1800);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        eyebrow="Workspace Preferences"
        title="Settings"
        description="Customize animation comfort, target career focus, and saved demo data."
      />

      <div className="glass-panel p-6 space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
          <div>
            <div className="text-sm text-white">Reduced Motion Mode</div>
            <p className="text-xs text-slate-400 mt-0.5">Keeps the landing particle eagle calm and nearly still.</p>
          </div>
          <button
            onClick={() => { updateSettings({ reducedMotion: !settings.reducedMotion }); flashSaved(); }}
            className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
              settings.reducedMotion ? 'bg-sky-400' : 'bg-white/15'
            }`}
            aria-label="Toggle reduced motion"
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                settings.reducedMotion ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <label className="block space-y-2 border-b border-white/[0.07] pb-5">
          <span className="text-sm text-white">Target Career Focus</span>
          <select
            value={settings.targetCareer}
            onChange={(e) => { updateSettings({ targetCareer: e.target.value }); flashSaved(); }}
            className="input-dark max-w-sm"
          >
            {CAREERS.map((c) => (
              <option key={c.id} value={c.id}>{c.title} ({c.category})</option>
            ))}
          </select>
        </label>

        <label className="block space-y-2 border-b border-white/[0.07] pb-5">
          <span className="text-sm text-white">Weekly Study Commitment: <span className="font-mono text-sky-300 tabular">{settings.weeklyHours} hrs</span></span>
          <input
            type="range" min={2} max={20} step={1}
            value={settings.weeklyHours}
            onChange={(e) => { updateSettings({ weeklyHours: Number(e.target.value) }); flashSaved(); }}
            className="w-full max-w-sm accent-sky-400 cursor-pointer"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div>
            <div className="text-sm text-white">Reset Saved Demo Data</div>
            <p className="text-xs text-slate-400 mt-0.5">Clears assessment history and roadmap checkboxes stored in your browser.</p>
          </div>
          <button
            onClick={() => { resetAllData(); flashSaved(); }}
            className="btn-outline border-rose-400/40 text-rose-300 hover:bg-rose-500/10 hover:border-rose-400/70 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Data
          </button>
        </div>

        {savedNote && (
          <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
            <Check className="h-4 w-4" /> Preferences updated
          </div>
        )}
      </div>
    </div>
  );
}
