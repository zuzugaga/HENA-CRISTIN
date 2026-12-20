import { useRef, useState } from 'react';
import { Send, Bot, UserRound } from 'lucide-react';
import { CAREERS, SUGGESTED_PROMPTS } from '../data';
import { useApp } from '../context/AppContext';
import { askAssistantMock } from '../services/api';
import { PageHeader } from '../components/UI';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export default function Assistant() {
  const { activeResult, settings } = useApp();
  const targetTitle = CAREERS.find((c) => c.id === settings.targetCareer)?.title;
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm0',
      role: 'assistant',
      text: 'Hello! I am Aurora’s sample career assistant. Ask about your assessment results, skill gaps, roadmap, resume bullets, or interviews. Responses are simulated until the backend AI service is connected.',
    },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const send = async (text: string) => {
    const clean = text.trim();
    if (!clean || busy) return;
    setMessages((m) => [...m, { id: `u_${Date.now()}`, role: 'user', text: clean }]);
    setInput('');
    setBusy(true);
    const reply = await askAssistantMock(clean, activeResult?.topSkill, targetTitle);
    setMessages((m) => [...m, { id: `a_${Date.now()}`, role: 'assistant', text: reply }]);
    setBusy(false);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 40);
  };

  return (
    <div className="flex flex-col gap-5 max-w-4xl">
      <PageHeader
        eyebrow="Mock Chat Interface"
        title="AI Career Assistant"
        description="Explore guidance on careers, assessments, resumes, and interviews. All replies below are clearly labeled sample responses."
      />

      <div className="flex flex-wrap gap-2">
        {SUGGESTED_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => send(p)}
            disabled={busy}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 hover:border-sky-300/40 hover:text-white transition-colors cursor-pointer"
          >
            {p}
          </button>
        ))}
      </div>

      <div className="glass-panel flex flex-col min-h-[420px] max-h-[60vh]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.role === 'assistant' && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sky-300/30 bg-sky-400/10 text-sky-300">
                  <Bot className="h-4 w-4" />
                </span>
              )}
              <div
                className={`max-w-[82%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-white text-[#02040A]'
                    : 'border border-white/[0.08] bg-white/[0.03] text-slate-200'
                }`}
              >
                {m.text}
              </div>
              {m.role === 'user' && (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-300">
                  <UserRound className="h-4 w-4" />
                </span>
              )}
            </div>
          ))}
          {busy && (
            <div className="text-xs text-slate-500 pl-11">Generating sample response…</div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); send(input); }}
          className="flex items-center gap-2 border-t border-white/[0.07] p-3.5"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a career question…"
            className="input-dark flex-1"
          />
          <button type="submit" disabled={busy || !input.trim()} className="btn-primary py-2.5 px-5">
            <Send className="h-4 w-4" /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
