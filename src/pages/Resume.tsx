import { Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/UI';

const FIELDS_META: { key: keyof ReturnType<typeof useApp>['resume']; label: string; rows?: number }[] = [
  { key: 'name', label: 'Full Name' },
  { key: 'role', label: 'Headline / Target Role' },
  { key: 'email', label: 'Email' },
  { key: 'location', label: 'Location' },
  { key: 'summary', label: 'Professional Summary', rows: 3 },
  { key: 'education', label: 'Education', rows: 2 },
  { key: 'techSkills', label: 'Technical Skills' },
  { key: 'softSkills', label: 'Soft Skills' },
  { key: 'experience', label: 'Experience', rows: 3 },
  { key: 'projects', label: 'Projects', rows: 3 },
  { key: 'certifications', label: 'Certifications & Achievements', rows: 2 },
];

export default function Resume() {
  const { resume, updateResume } = useApp();

  const downloadResume = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${resume.name} — Resume</title>
      <style>body{font-family:system-ui,sans-serif;max-width:780px;margin:40px auto;padding:0 24px;color:#0f172a;line-height:1.55}
      h1{margin:0;font-size:28px}h2{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:#0369a1;border-bottom:1px solid #cbd5e1;padding-bottom:4px;margin-top:24px}
      .meta{color:#475569;font-size:14px;margin:4px 0 16px}</style></head><body>
      <h1>${resume.name}</h1><div class="meta">${resume.role} · ${resume.email} · ${resume.location}</div>
      <h2>Summary</h2><p>${resume.summary}</p>
      <h2>Experience</h2><p>${resume.experience.replace(/\n/g, '<br/>')}</p>
      <h2>Projects</h2><p>${resume.projects.replace(/\n/g, '<br/>')}</p>
      <h2>Education</h2><p>${resume.education}</p>
      <h2>Skills</h2><p><strong>Technical:</strong> ${resume.techSkills}<br/><strong>Soft:</strong> ${resume.softSkills}</p>
      <h2>Certifications & Achievements</h2><p>${resume.certifications}</p></body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${resume.name.toLowerCase().replace(/\s+/g, '-')}-resume.html`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Live Preview & Export"
        title="Resume Builder"
        description="Edit your details on the left, switch templates, and download a clean HTML resume file anytime."
        action={
          <div className="flex items-center gap-2">
            {(['minimal', 'split'] as const).map((t) => (
              <button
                key={t}
                onClick={() => updateResume({ template: t })}
                className={`rounded-lg px-3 py-2 text-xs capitalize border cursor-pointer ${
                  resume.template === t ? 'border-sky-300/60 bg-sky-400/15 text-white' : 'border-white/10 text-slate-400'
                }`}
              >
                {t}
              </button>
            ))}
            <button onClick={downloadResume} className="btn-primary py-2 px-4 text-xs">
              <Download className="h-3.5 w-3.5" /> Export
            </button>
          </div>
        }
      />

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Form */}
        <div className="lg:col-span-5 glass-panel p-6 space-y-4">
          {FIELDS_META.map(({ key, label, rows }) => (
            <label key={key} className="block space-y-1.5">
              <span className="text-xs text-slate-400">{label}</span>
              {rows ? (
                <textarea
                  rows={rows}
                  value={resume[key]}
                  onChange={(e) => updateResume({ [key]: e.target.value })}
                  className="input-dark resize-y text-xs"
                />
              ) : (
                <input
                  value={resume[key]}
                  onChange={(e) => updateResume({ [key]: e.target.value })}
                  className="input-dark text-xs"
                />
              )}
            </label>
          ))}
        </div>

        {/* Live preview */}
        <div className="lg:col-span-7 rounded-xl bg-white text-slate-900 p-8 shadow-2xl min-h-[620px]">
          <div className={resume.template === 'split' ? 'grid gap-6 sm:grid-cols-12' : 'space-y-5'}>
            <div className={resume.template === 'split' ? 'sm:col-span-4 border-b sm:border-b-0 sm:border-r border-slate-200 pb-4 sm:pb-0 sm:pr-5 space-y-4' : 'border-b border-slate-200 pb-4'}>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950">{resume.name}</h2>
                <p className="text-sm text-sky-700 font-medium">{resume.role}</p>
                <p className="text-xs text-slate-500 mt-1">{resume.email} · {resume.location}</p>
              </div>
              {resume.template === 'split' && (
                <>
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-1">Technical</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">{resume.techSkills}</p>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-1">Soft Skills</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">{resume.softSkills}</p>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-1">Education</h3>
                    <p className="text-xs text-slate-700 leading-relaxed">{resume.education}</p>
                  </div>
                </>
              )}
            </div>

            <div className={resume.template === 'split' ? 'sm:col-span-8 space-y-4' : 'space-y-4'}>
              {[
                ['Summary', resume.summary],
                ['Experience', resume.experience],
                ['Projects', resume.projects],
                ...(resume.template === 'minimal' ? [
                  ['Education', resume.education],
                  ['Technical Skills', resume.techSkills],
                  ['Soft Skills', resume.softSkills],
                ] : []),
                ['Certifications & Achievements', resume.certifications],
              ].map(([title, body]) => (
                <div key={title}>
                  <h3 className="text-[11px] font-semibold uppercase tracking-widest text-sky-700 border-b border-slate-100 pb-1 mb-1.5">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
