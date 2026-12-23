import { useState } from 'react';
import { Braces, KeyRound, Binary, ShieldCheck, Terminal } from 'lucide-react';
import JsonFormatter from './components/JsonFormatter';
import JwtDecoder from './components/JwtDecoder';
import Base64Tool from './components/Base64Tool';

const TOOLS = [
  { id: 'json', label: 'JSON Formatter', tag: 'FMT-01', icon: Braces, component: JsonFormatter },
  { id: 'jwt', label: 'JWT Decoder', tag: 'SEC-02', icon: KeyRound, component: JwtDecoder },
  { id: 'base64', label: 'Base64 Tool', tag: 'ENC-03', icon: Binary, component: Base64Tool },
];

export default function App() {
  const [activeId, setActiveId] = useState('json');
  const ActiveTool = TOOLS.find((t) => t.id === activeId).component;

  return (
    <div className="relative min-h-screen bg-[#05070e] text-slate-100 cyber-grid overflow-hidden">
      <div className="pointer-events-none fixed -top-40 -left-32 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="pointer-events-none fixed top-1/3 -right-40 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />

      <header className="sticky top-0 z-20 border-b border-cyan-500/15 bg-[#05070e]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 neon-glow">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-wider text-white uppercase">
                Dev<span className="text-cyan-400">Toolkit</span>
              </h1>
              <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                Client-Side Utility Suite
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/5 px-3.5 py-1.5 font-mono text-xs text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400 pulse-dot" />
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>LOCAL ENGINE · ZERO UPLOADS</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 flex flex-wrap gap-3">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = tool.id === activeId;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveId(tool.id)}
                className={`group flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${isActive
                    ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200 neon-glow'
                    : 'border-slate-800 bg-[#0b1020]/70 text-slate-400 hover:border-cyan-500/30 hover:text-slate-100'
                  }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-cyan-300' : 'text-slate-500 group-hover:text-cyan-400'}`} />
                <span className="font-[family-name:var(--font-display)] tracking-wide">{tool.label}</span>
                <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${isActive ? 'bg-cyan-400/20 text-cyan-300' : 'bg-slate-800/80 text-slate-500'
                  }`}>
                  {tool.tag}
                </span>
              </button>
            );
          })}
        </div>

        <div key={activeId} className="glass-panel animate-panel rounded-2xl p-6 md:p-8">
          <ActiveTool />
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/60 pt-4 font-mono text-[11px] text-slate-500">
          <span>STATUS: READY // 100% BROWSER-SIDE</span>
          <span>BUILT FOR SPEED & PRIVACY</span>
        </footer>
      </main>
    </div>
  );
}
