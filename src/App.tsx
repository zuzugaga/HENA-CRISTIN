import { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Shell from './components/Shell';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Assessments from './pages/Assessments';
import BeginnerTest from './pages/BeginnerTest';
import AdaptiveTest from './pages/AdaptiveTest';
import Results from './pages/Results';
import Careers from './pages/Careers';
import SkillGap from './pages/SkillGap';
import Roadmap from './pages/Roadmap';
import Jobs from './pages/Jobs';
import Resume from './pages/Resume';
import Assistant from './pages/Assistant';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function Protected({ children }: { children: ReactNode }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/" replace />;
  return <Shell>{children}</Shell>;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Protected><Home /></Protected>} />
          <Route path="/assessments" element={<Protected><Assessments /></Protected>} />
          <Route path="/assessments/beginner" element={<Protected><BeginnerTest /></Protected>} />
          <Route path="/assessments/intermediate/:fieldId" element={<Protected><AdaptiveTest level="intermediate" /></Protected>} />
          <Route path="/assessments/advanced/:fieldId" element={<Protected><AdaptiveTest level="advanced" /></Protected>} />
          <Route path="/results" element={<Protected><Results /></Protected>} />
          <Route path="/careers" element={<Protected><Careers /></Protected>} />
          <Route path="/skill-gap" element={<Protected><SkillGap /></Protected>} />
          <Route path="/roadmap" element={<Protected><Roadmap /></Protected>} />
          <Route path="/jobs" element={<Protected><Jobs /></Protected>} />
          <Route path="/resume" element={<Protected><Resume /></Protected>} />
          <Route path="/assistant" element={<Protected><Assistant /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/settings" element={<Protected><Settings /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
