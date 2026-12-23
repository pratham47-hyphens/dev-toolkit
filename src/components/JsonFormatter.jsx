import { useState } from 'react';
import { Copy, Check, Trash2, Sparkles, Minimize2 } from 'lucide-react';

export default function JsonFormatter() {
    const [input, setInput] = useState('');
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const handleFormat = (spaces = 2) => {
        setError('');
        if (!input.trim()) return;
        try {
            const parsed = JSON.parse(input);
            setInput(JSON.stringify(parsed, null, spaces));
        } catch (err) {
            setError(`Invalid JSON: ${err.message}`);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(input);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white">
                        JSON Formatter & Validator
                    </h2>
                    <p className="text-sm text-slate-400">
                        Pretty-print, minify, and catch syntax errors locally.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => handleFormat(2)}
                        className="flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 neon-glow transition cursor-pointer"
                    >
                        <Sparkles className="h-4 w-4" /> Format
                    </button>
                    <button
                        onClick={() => handleFormat(0)}
                        className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-1.5 text-sm font-medium text-slate-200 hover:border-cyan-500/40 hover:text-white transition cursor-pointer"
                    >
                        <Minimize2 className="h-4 w-4" /> Minify
                    </button>
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-slate-200 hover:border-cyan-500/40 transition cursor-pointer"
                    >
                        {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button
                        onClick={() => { setInput(''); setError(''); }}
                        className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-rose-400 hover:border-rose-500/40 transition cursor-pointer"
                    >
                        <Trash2 className="h-4 w-4" /> Clear
                    </button>
                </div>
            </div>

            {error && (
                <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 font-mono text-sm text-rose-300">
                    {error}
                </div>
            )}

            <textarea
                value={input}
                onChange={(e) => { setInput(e.target.value); setError(''); }}
                placeholder='Paste raw JSON here... e.g. {"name":"DevToolkit","mode":"cyber"}'
                className="h-96 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-emerald-300 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                spellCheck={false}
            />
        </div>
    );
}
