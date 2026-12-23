import { useState, useEffect, useMemo } from 'react';
import {
  Braces,
  KeyRound,
  Binary,
  Regex,
  Database,
  Hash,
  Fingerprint,
  Clock,
  ShieldCheck,
  Terminal,
  Search,
  X,
} from 'lucide-react';
import JsonFormatter from './components/JsonFormatter';
import JwtDecoder from './components/JwtDecoder';
import Base64Tool from './components/Base64Tool';
import RegexTester from './components/RegexTester';
import SqlFormatter from './components/SqlFormatter';
import HashGenerator from './components/HashGenerator';
import UuidGenerator from './components/UuidGenerator';
import CronParser from './components/CronParser';

const TOOLS = [
  { id: 'json', label: 'JSON', tag: 'FMT-01', desc: 'Format, minify, and validate JSON', icon: Braces, component: JsonFormatter },
  { id: 'jwt', label: 'JWT', tag: 'SEC-02', desc: 'Decode JWT header & payload locally', icon: KeyRound, component: JwtDecoder },
  { id: 'base64', label: 'Base64', tag: 'ENC-03', desc: 'Encode and decode UTF-8 / Base64', icon: Binary, component: Base64Tool },
  { id: 'regex', label: 'Regex', tag: 'PAT-04', desc: 'Live pattern matching with highlights', icon: Regex, component: RegexTester },
  { id: 'sql', label: 'SQL', tag: 'QRY-05', desc: 'Indent SQL & uppercase keywords', icon: Database, component: SqlFormatter },
  { id: 'hash', label: 'Hash', tag: 'CRY-06', desc: 'Generate SHA-256, SHA-512, and SHA-1', icon: Hash, component: HashGenerator },
  { id: 'uuid', label: 'UUID', tag: 'GEN-07', desc: 'Bulk generate random UUID v4 strings', icon: Fingerprint, component: UuidGenerator },
  { id: 'cron', label: 'Cron', tag: 'SCH-08', desc: 'Parse 5-field cron schedules', icon: Clock, component: CronParser },
];

export default function App() {
  const [activeId, setActiveId] = useState('json');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');

  const ActiveTool = TOOLS.find((t) => t.id === activeId).component;

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
        setQuery('');
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS;
    return TOOLS.filter(
      (t) =>
        t.label.toLowerCase().includes(q) ||
        t.tag.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q)
    );
  }, [query]);

  const selectTool = (id) => {
    setActiveId(id);
    setPaletteOpen(false);
    setQuery('');
  };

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

          <div className="flex items-center gap-3">
            <button
              onClick={() => { setPaletteOpen(true); setQuery(''); }}
              className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-cyan-400/50 hover:text-white transition cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Jump to tool...</span>
              <kbd className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
                Ctrl K
              </kbd>
            </button>

            <div className="hidden md:flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/5 px-3.5 py-1.5 font-mono text-xs text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400 pulse-dot" />
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>LOCAL ENGINE · ZERO UPLOADS</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = tool.id === activeId;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveId(tool.id)}
                className={`group flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${isActive
                    ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200 neon-glow'
                    : 'border-slate-800 bg-[#0b1020]/70 text-slate-400 hover:border-cyan-500/30 hover:text-slate-100'
                  }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-cyan-300' : 'text-slate-500 group-hover:text-cyan-400'}`} />
                <span className="font-[family-name:var(--font-display)] tracking-wide">{tool.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${isActive ? 'bg-cyan-400/20 text-cyan-300' : 'bg-slate-800/80 text-slate-500'
                    }`}
                >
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
          <span>PRESS CTRL + K TO SWITCH TOOLS</span>
        </footer>
      </main>

      {paletteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl border border-cyan-400/30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filteredTools.length > 0) {
                    selectTool(filteredTools[0].id);
                  }
                }}
                placeholder="Type a tool name (e.g. hash, uuid, cron, regex)..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
              <button
                onClick={() => setPaletteOpen(false)}
                className="text-slate-500 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-auto p-2">
              {filteredTools.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs text-slate-500">
                  No matching tools found.
                </p>
              ) : (
                filteredTools.map((tool) => {
                  const Icon = tool.icon;
                  const isActive = tool.id === activeId;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => selectTool(tool.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${isActive
                          ? 'bg-cyan-500/15 text-cyan-200'
                          : 'text-slate-300 hover:bg-slate-800/70'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-cyan-400" />
                        <div>
                          <div className="font-[family-name:var(--font-display)] text-sm font-medium">
                            {tool.label}
                          </div>
                          <div className="text-xs text-slate-500">{tool.desc}</div>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-500">{tool.tag}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
