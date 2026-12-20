import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { MockUser, signInWithGoogleMock, signOutMock } from '../services/auth';
import { Difficulty, FieldId, LevelId } from '../data';

export interface AssessmentResult {
  id: string;
  date: string;
  level: LevelId;
  field: FieldId | 'discovery';
  overallScore: number;
  mcqScore?: number;
  mcqTotal?: number;
  taskScore?: number;
  taskTotal?: number;
  topSkill: string;
  skillScores: { skill: string; score: number }[];
  recommendedCareers: string[];
  pathLog?: { q: number; difficulty: Difficulty; correct: boolean }[];
}

export interface ResumeData {
  name: string;
  role: string;
  email: string;
  location: string;
  summary: string;
  education: string;
  techSkills: string;
  softSkills: string;
  experience: string;
  projects: string;
  certifications: string;
  template: 'minimal' | 'split';
}

interface SettingsState {
  reducedMotion: boolean;
  targetCareer: string;
  weeklyHours: number;
}

interface AppState {
  user: MockUser | null;
  authLoading: boolean;
  results: AssessmentResult[];
  activeResultId: string | null;
  completedRoadmap: string[];
  resume: ResumeData;
  settings: SettingsState;
}

const DEFAULT_RESUME: ResumeData = {
  name: 'Alex Lin',
  role: 'Aspiring Full-Stack Developer',
  email: 'alex.lin@example.com',
  location: 'Singapore · Open to Remote',
  summary: 'Curious problem solver combining structured analytical thinking with modern web development to build clear, user-friendly products.',
  education: 'B.Sc. Computer Science — Class of 2026',
  techSkills: 'TypeScript, React, Python, SQL, Git, REST APIs',
  softSkills: 'Logical Thinking, Communication, Adaptability, Collaboration',
  experience: 'Student Software Assistant · Campus Lab (2025)\nBuilt an internal booking portal that reduced scheduling emails by 40%.',
  projects: 'Aurora Career Prototype — Interactive React SPA with Canvas particle animation and adaptive quiz logic.',
  certifications: 'Foundations of Web Accessibility · Data Analysis Essentials',
  template: 'minimal',
};

const INITIAL: AppState = {
  user: null,
  authLoading: false,
  results: [],
  activeResultId: null,
  completedRoadmap: ['r1'],
  resume: DEFAULT_RESUME,
  settings: { reducedMotion: false, targetCareer: 'fullstack', weeklyHours: 6 },
};

const STORAGE_KEY = 'aurora_career_state_v1';

const loadState = (): AppState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL;
    const parsed = JSON.parse(raw);
    return { ...INITIAL, ...parsed, authLoading: false, settings: { ...INITIAL.settings, ...parsed.settings }, resume: { ...DEFAULT_RESUME, ...parsed.resume } };
  } catch {
    return INITIAL;
  }
};

interface ContextValue extends AppState {
  login: () => Promise<MockUser>;
  logout: () => Promise<void>;
  addResult: (res: Omit<AssessmentResult, 'id' | 'date'>) => AssessmentResult;
  setActiveResultId: (id: string | null) => void;
  toggleRoadmapItem: (id: string) => void;
  updateResume: (patch: Partial<ResumeData>) => void;
  updateSettings: (patch: Partial<SettingsState>) => void;
  resetAllData: () => void;
  activeResult: AssessmentResult | null;
  skillMap: Record<string, number>;
}

const AppContext = createContext<ContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    const { authLoading: _, ...persist } = state;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(persist)); } catch {}
  }, [state]);

  const login = async () => {
    setState((s) => ({ ...s, authLoading: true }));
    const user = await signInWithGoogleMock();
    setState((s) => ({
      ...s,
      user,
      authLoading: false,
      resume: { ...s.resume, name: user.displayName, email: user.email },
    }));
    return user;
  };

  const logout = async () => {
    await signOutMock();
    setState((s) => ({ ...s, user: null }));
  };

  const addResult = (res: Omit<AssessmentResult, 'id' | 'date'>) => {
    const entry: AssessmentResult = {
      ...res,
      id: `res_${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setState((s) => ({ ...s, results: [entry, ...s.results], activeResultId: entry.id }));
    return entry;
  };

  const setActiveResultId = (id: string | null) => setState((s) => ({ ...s, activeResultId: id }));

  const toggleRoadmapItem = (id: string) =>
    setState((s) => ({
      ...s,
      completedRoadmap: s.completedRoadmap.includes(id)
        ? s.completedRoadmap.filter((x) => x !== id)
        : [...s.completedRoadmap, id],
    }));

  const updateResume = (patch: Partial<ResumeData>) =>
    setState((s) => ({ ...s, resume: { ...s.resume, ...patch } }));

  const updateSettings = (patch: Partial<SettingsState>) =>
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState((s) => ({ ...INITIAL, user: s.user }));
  };

  const activeResult =
    state.results.find((r) => r.id === state.activeResultId) || state.results[0] || null;

  // Aggregate best known score per skill across assessments
  const skillMap: Record<string, number> = {};
  for (const r of [...state.results].reverse()) {
    for (const sk of r.skillScores) {
      skillMap[sk.skill] = Math.max(skillMap[sk.skill] ?? 0, sk.score);
    }
  }

  return (
    <AppContext.Provider
      value={{
        ...state,
        login, logout, addResult, setActiveResultId,
        toggleRoadmapItem, updateResume, updateSettings, resetAllData,
        activeResult, skillMap,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
