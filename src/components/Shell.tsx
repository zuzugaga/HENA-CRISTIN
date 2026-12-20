import { useState, ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  House, Compass, ClipboardCheck, ChartColumn, Route, Briefcase,
  FileText, Bot, ChartNoAxesCombined, UserRound, Settings,
  PanelLeftClose, PanelLeftOpen, Menu, X, LogOut,
} from 'lucide-react';
import { BrandMark } from './UI';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home', icon: House, end: true },
  { to: '/careers', label: 'Career Explorer', icon: Compass },
  { to: '/assessments', label: 'Tests & Assessments', icon: ClipboardCheck },
  { to: '/skill-gap', label: 'Skill Gap Analyzer', icon: ChartColumn },
  { to: '/roadmap', label: 'Learning Roadmap', icon: Route },
  { to: '/jobs', label: 'Jobs & Internships', icon: Briefcase },
  { to: '/resume', label: 'Resume Builder', icon: FileText },
  { to: '/assistant', label: 'AI Career Assistant', icon: Bot },
  { to: '/results', label: 'My Progress', icon: ChartNoAxesCombined },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Shell({ children }: { children: ReactNode }) {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderNav = (onSelect?: () => void) => (
    <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3">
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onSelect}
          title={collapsed ? label : undefined}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-colors whitespace-nowrap ${
              isActive
                ? 'bg-sky-400/12 text-white border border-sky-300/20'
                : 'text-slate-400 border border-transparent hover:bg-white/[0.04] hover:text-slate-100'
            }`
          }
        >
          <Icon className="h-[17px] w-[17px] shrink-0" strokeWidth={1.5} />
          {(!collapsed || onSelect) && <span className="truncate">{label}</span>}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#02040A] text-[#E6EEFF]">
      {/* Desktop collapsible sidebar */}
      <aside
        className={`hidden lg:flex sticky top-0 h-screen shrink-0 flex-col border-r border-white/[0.07] bg-[#030712]/90 backdrop-blur-xl transition-all duration-200 ${
          collapsed ? 'w-[68px]' : 'w-[244px]'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/[0.06] px-4">
          <NavLink to="/dashboard" className="overflow-hidden">
            <BrandMark compact={collapsed} />
          </NavLink>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="text-slate-500 hover:text-white transition-colors cursor-pointer"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>
        {renderNav()}
        <div className="border-t border-white/[0.06] p-3">
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'}`}>
            {user?.photoURL && (
              <img src={user.photoURL} alt={user.displayName} className="h-8 w-8 rounded-full shrink-0" />
            )}
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-white">{user?.displayName || 'Demo User'}</p>
                <p className="truncate text-[11px] text-slate-500">{user?.email || 'demo@example.com'}</p>
              </div>
            )}
            {!collapsed && (
              <button onClick={handleLogout} title="Sign out" className="text-slate-500 hover:text-sky-300 cursor-pointer">
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: -270 }} animate={{ x: 0 }} exit={{ x: -270 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full w-[264px] flex-col border-r border-white/[0.08] bg-[#040916]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex h-16 items-center justify-between border-b border-white/[0.06] px-4">
                <BrandMark />
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="text-slate-400">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderNav(() => setMobileOpen(false))}
              <button
                onClick={handleLogout}
                className="m-3 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:text-white"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 lg:hidden items-center justify-between border-b border-white/[0.07] bg-[#02040A]/90 px-4 backdrop-blur-md">
          <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="text-slate-300">
            <Menu className="h-5 w-5" />
          </button>
          <BrandMark />
          <NavLink to="/profile" className="shrink-0">
            {user?.photoURL && <img src={user.photoURL} alt="Profile" className="h-7 w-7 rounded-full" />}
          </NavLink>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
