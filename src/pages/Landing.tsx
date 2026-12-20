import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Play, Sparkles, Layers, Zap, Mouse, Menu, X,
  Compass, Route, Briefcase, FileText, Bot, Mail, Check,
} from 'lucide-react';
import ParticleEagle from '../components/ParticleEagle';
import { BrandMark, GoogleIcon, HowItWorksModal } from '../components/UI';
import { useApp } from '../context/AppContext';
import { CAREERS } from '../data';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'assessments', label: 'Assessments' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact' },
];

const RIGHT_RAIL = [
  { icon: Sparkles, label: 'Discover Skills', target: 'assessments' },
  { icon: Layers, label: 'Close Skill Gaps', target: 'features' },
  { icon: Zap, label: 'Explore Careers', target: 'careers' },
];

const FEATURES = [
  { icon: Compass, title: 'Career Explorer', desc: 'Compare IT and non-IT paths, required skills, tools, and role expectations.' },
  { icon: Layers, title: 'Skill Gap Analyzer', desc: 'Spot gaps between your demonstrated score and your chosen career benchmark.' },
  { icon: Route, title: 'Learning Roadmap', desc: 'Checkable phases with topics, practice exercises, and portfolio mini-projects.' },
  { icon: Briefcase, title: 'Jobs & Internships', desc: 'Browse searchable sample opportunities filtered by field, level, and location.' },
  { icon: FileText, title: 'Resume Builder', desc: 'Shape live-preview resume templates and export a clean printable version.' },
  { icon: Bot, title: 'AI Career Assistant', desc: 'Guided career chat covering results, roadmaps, resumes, and interviews.' },
];

const LEVELS = [
  { name: 'Beginner', tag: 'Hidden Skill Discovery', desc: 'Interactive mystery, design, escape, and decision scenarios. No exam pressure or coding jargon.' },
  { name: 'Intermediate', tag: 'Knowledge Assessment', desc: '10 adaptive MCQs (Easy → Difficult) plus 3 coding or practical business case tasks.' },
  { name: 'Advanced', tag: 'Expertise Assessment', desc: '10 deep scenario MCQs and 5 advanced engineering or strategic case challenges.' },
];

export default function Landing() {
  const { login, authLoading, settings } = useApp();
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [howOpen, setHowOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contact, setContact] = useState({ name: '', email: '', message: '' });

  const scrollTo = (id: string) => {
    setActiveNav(id);
    setDrawerOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogin = async () => {
    await login();
    navigate('/dashboard');
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.email.includes('@') || !contact.message.trim()) return;
    setContactSent(true);
    setContact({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-[#02040A] text-[#E6EEFF] relative overflow-x-hidden">
      {/* Top transparent navbar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-20 items-center justify-between px-6 md:px-12 lg:px-16 transition-colors bg-gradient-to-b from-[#02040A]/80 to-transparent">
        <button onClick={() => scrollTo('home')} className="cursor-pointer">
          <BrandMark />
        </button>

        <nav className="hidden lg:flex items-center gap-8 text-[13px]">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeNav === link.id ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
              {activeNav === link.id && (
                <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-white" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLogin}
            disabled={authLoading}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2 text-[13px] text-white transition-all hover:border-sky-300/70 hover:bg-sky-400/10 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {authLoading ? 'Signing in…' : 'Get Started'} <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden text-white p-2"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile navbar drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/80 backdrop-blur-md"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="ml-auto flex h-full w-72 flex-col border-l border-white/10 bg-[#030712] p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <BrandMark />
                <button onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="text-slate-400">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-4">
                {NAV_LINKS.map((l) => (
                  <button key={l.id} onClick={() => scrollTo(l.id)} className="text-left text-base text-slate-300 hover:text-white">
                    {l.label}
                  </button>
                ))}
              </div>
              <button onClick={handleLogin} disabled={authLoading} className="btn-primary mt-auto w-full">
                <GoogleIcon /> {authLoading ? 'Signing in…' : 'Continue with Google'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL-SCREEN CINEMATIC HERO */}
      <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
        {/* Live Canvas Particle Eagle (right ~60% on desktop, behind/above on mobile) */}
        <div className="absolute inset-0 z-0">
          <ParticleEagle reducedMotion={settings.reducedMotion} className="h-full w-full" />
        </div>

        {/* Soft left vignette so copy always stays razor-sharp over particles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(90deg, rgba(2,4,10,0.94) 0%, rgba(2,4,10,0.72) 34%, rgba(2,4,10,0.18) 58%, rgba(2,4,10,0.06) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-[#02040A] to-transparent"
        />

        {/* Main hero content */}
        <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 pt-44 sm:pt-56 md:pt-0 pb-24 md:pb-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg lg:w-[42%]"
          >
            <div className="eyebrow mb-6">
              <span className="h-px w-8 bg-slate-500" />
              <span>Skills Into Careers</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-[74px] font-extralight leading-[1.03] tracking-[-0.03em] text-white">
              Build Your
              <span className="block sky-text font-light">Future</span>
            </h1>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-300/85 font-light">
              We help students, graduates and professionals discover hidden skills, close skill gaps
              and find the right career, in IT and beyond.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button onClick={handleLogin} disabled={authLoading} className="btn-primary py-3.5 px-7">
                <GoogleIcon />
                <span>{authLoading ? 'Signing in…' : 'Continue with Google'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => setHowOpen(true)}
                className="group inline-flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.03] transition-all group-hover:border-sky-300/70 group-hover:bg-sky-400/10">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
                <span className="whitespace-nowrap">See How It Works</span>
              </button>
            </div>

            {/* Mobile horizontal 3-item feature strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 lg:hidden">
              {RIGHT_RAIL.map(({ icon: Icon, label, target }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(target)}
                  className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-sky-200 transition-colors"
                >
                  <Icon className="h-3.5 w-3.5 text-sky-300" strokeWidth={1.5} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Desktop right-edge vertical list */}
        <div className="hidden lg:flex absolute right-8 xl:right-12 top-1/2 -translate-y-1/2 z-20 flex-col gap-9">
          {RIGHT_RAIL.map(({ icon: Icon, label, target }) => (
            <button
              key={label}
              onClick={() => scrollTo(target)}
              className="group flex flex-col items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-slate-400 hover:text-sky-200 transition-colors cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#02040A]/50 transition-all group-hover:border-sky-300/50 group-hover:shadow-[0_0_20px_rgba(125,211,252,0.28)]">
                <Icon className="h-4 w-4" strokeWidth={1.4} />
              </span>
              <span className="whitespace-nowrap">{label}</span>
            </button>
          ))}
        </div>

        {/* Bottom-left Scroll Down */}
        <button
          onClick={() => scrollTo('about')}
          className="absolute bottom-7 left-6 md:left-12 lg:left-16 z-10 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <Mouse className="h-4 w-4" strokeWidth={1.4} />
          <span>Scroll Down</span>
          <span className="h-px w-10 bg-slate-600" />
        </button>

        {/* Bottom-right tagline */}
        <div className="hidden sm:inline-flex items-center gap-3 absolute bottom-7 right-6 md:right-12 lg:right-16 z-10 text-[10px] uppercase tracking-[0.26em] text-slate-400">
          <span className="h-px w-10 bg-slate-600" />
          <span>Built For Future Careers</span>
        </div>
      </section>

      {/* BELOW-HERO SECTIONS */}
      <section id="about" className="section-wrap py-24 border-t border-white/[0.06]">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <div className="eyebrow mb-4"><span className="h-px w-6 bg-sky-300/60" />About Aurora</div>
            <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-white">
              Clarity before your next career leap.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-[15px] leading-relaxed text-slate-400">
            <p>
              Most platforms ask you to pick a job title before you know what you enjoy or where you excel.
              Aurora starts from your demonstrated strengths — whether you are discovering hidden interests for
              the first time or validating deep expertise in software or business.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/[0.08]">
              {[
                ['3', 'Assessment Levels'],
                ['IT & Non-IT', 'Career Pathways'],
                ['6', 'Guided Workspaces'],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-2xl sm:text-3xl font-light text-white tabular">{num}</div>
                  <div className="mt-1 text-xs text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="section-wrap py-24 border-t border-white/[0.06]">
        <div className="eyebrow mb-4"><span className="h-px w-6 bg-sky-300/60" />Platform Capabilities</div>
        <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-white mb-12">
          Six connected tools, one calm workspace.
        </h2>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border-t border-white/[0.08] pt-6">
              <Icon className="h-5 w-5 text-sky-300 mb-4" strokeWidth={1.4} />
              <h3 className="font-display text-lg font-light text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="assessments" className="section-wrap py-24 border-t border-white/[0.06]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="eyebrow mb-4"><span className="h-px w-6 bg-sky-300/60" />Adaptive Assessments</div>
            <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-white">
              Start at your true starting point.
            </h2>
          </div>
          <button onClick={handleLogin} className="btn-outline">
            Try an Assessment <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {LEVELS.map((lv, i) => (
            <div key={lv.name} className="glass-panel p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-5">
                  <span className="font-mono">0{i + 1}</span>
                  <span>{lv.tag}</span>
                </div>
                <h3 className="font-display text-xl font-light text-white">{lv.name}</h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{lv.desc}</p>
              </div>
              <button
                onClick={handleLogin}
                className="mt-7 inline-flex items-center gap-2 text-xs text-sky-300 hover:text-white transition-colors cursor-pointer"
              >
                Enter {lv.name} track <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="careers" className="section-wrap py-24 border-t border-white/[0.06]">
        <div className="eyebrow mb-4"><span className="h-px w-6 bg-sky-300/60" />Career Pathways</div>
        <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-white mb-10">
          Built for IT and non-IT futures alike.
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAREERS.map((c) => (
            <button
              key={c.id}
              onClick={handleLogin}
              className="text-left border-b border-white/[0.08] pb-6 pt-2 group transition-colors hover:border-sky-300/40 cursor-pointer"
            >
              <div className="text-[11px] text-slate-500 mb-2">
                {c.category} · {c.skills[0].name}
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-light text-white group-hover:text-sky-200 transition-colors">{c.title}</h3>
                <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-sky-300 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-2 text-sm text-slate-400 line-clamp-2">{c.summary}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="contact" className="section-wrap py-24 border-t border-white/[0.06]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="eyebrow mb-4"><span className="h-px w-6 bg-sky-300/60" />Contact</div>
            <h2 className="font-display text-3xl font-light text-white">Bring Aurora to your campus or team.</h2>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              This frontend prototype uses clearly separated mock services so backend teams can connect real OAuth,
              databases, and execution sandboxes smoothly.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm text-slate-300">
              <Mail className="h-4 w-4 text-sky-300" /> hello@aurora-careers.example
            </div>
          </div>

          <form onSubmit={handleContact} className="lg:col-span-7 glass-panel p-6 sm:p-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                placeholder="Your name" className="input-dark"
              />
              <input
                required type="email" value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                placeholder="Email address" className="input-dark"
              />
            </div>
            <textarea
              required rows={4} value={contact.message}
              onChange={(e) => setContact({ ...contact, message: e.target.value })}
              placeholder="Tell us what you are exploring…" className="input-dark resize-none"
            />
            <div className="flex items-center justify-between gap-4">
              <button type="submit" className="btn-primary px-6 py-2.5">
                Send Message <ArrowRight className="h-4 w-4" />
              </button>
              {contactSent && (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                  <Check className="h-4 w-4" /> Demo message saved
                </span>
              )}
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8">
        <div className="section-wrap flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <BrandMark />
          <div className="flex items-center gap-6">
            <button onClick={() => scrollTo('about')} className="hover:text-white cursor-pointer">About</button>
            <button onClick={() => scrollTo('assessments')} className="hover:text-white cursor-pointer">Assessments</button>
            <button onClick={() => scrollTo('careers')} className="hover:text-white cursor-pointer">Careers</button>
            <button onClick={handleLogin} className="hover:text-sky-300 cursor-pointer">Demo Sign In</button>
          </div>
          <span>Frontend prototype · Sample data</span>
        </div>
      </footer>

      <HowItWorksModal open={howOpen} onClose={() => setHowOpen(false)} onStart={handleLogin} />
    </div>
  );
}
