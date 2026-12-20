import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { Play, Send, Terminal } from 'lucide-react';
import { RunResult } from '../services/api';

interface Props {
  lang: 'python' | 'javascript';
  onLangChange: (lang: 'python' | 'javascript') => void;
  value: string;
  onChange: (val: string) => void;
  onRun: () => void;
  onSubmit: () => void;
  busy: boolean;
  output: RunResult | null;
}

export default function CodeEditor({
  lang, onLangChange, value, onChange, onRun, onSubmit, busy, output,
}: Props) {
  return (
    <div className="glass-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] px-4 py-2.5 bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          {(['python', 'javascript'] as const).map((l) => (
            <button
              key={l}
              onClick={() => onLangChange(l)}
              className={`rounded-md px-3 py-1 text-xs font-mono transition-colors cursor-pointer ${
                lang === l ? 'bg-sky-400/20 text-sky-200 border border-sky-300/30' : 'text-slate-400 hover:text-white border border-transparent'
              }`}
            >
              {l === 'python' ? 'Python' : 'JavaScript'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onRun} disabled={busy} className="btn-outline px-3.5 py-1.5 text-xs">
            <Play className="h-3.5 w-3.5" /> {busy ? 'Running…' : 'Run'}
          </button>
          <button onClick={onSubmit} disabled={busy} className="btn-primary px-4 py-1.5 text-xs">
            <Send className="h-3.5 w-3.5" /> Submit
          </button>
        </div>
      </div>

      <CodeMirror
        value={value}
        height="240px"
        theme={oneDark}
        extensions={[lang === 'python' ? python() : javascript()]}
        onChange={onChange}
        basicSetup={{ lineNumbers: true, foldGutter: false, highlightActiveLine: true }}
        className="text-sm font-mono"
      />

      <div className="border-t border-white/[0.07] bg-[#02050D] px-4 py-3">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5" /> Simulated Output Panel
          </span>
          {output && <span className="tabular">{output.runtimeMs} ms</span>}
        </div>
        <pre className={`whitespace-pre-wrap font-mono text-xs leading-relaxed ${
          !output ? 'text-slate-500' : output.passed ? 'text-emerald-300' : 'text-amber-300'
        }`}>
          {output ? output.output : 'Click Run to preview simulated execution, or Submit to record your task.'}
        </pre>
      </div>
    </div>
  );
}
