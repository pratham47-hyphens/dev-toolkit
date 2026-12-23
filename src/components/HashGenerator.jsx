import { useState, useEffect } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';

async function digestText(text, algorithm) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest(algorithm, data);
    return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
}

const ALGOS = ['SHA-256', 'SHA-512', 'SHA-1'];

export default function HashGenerator() {
    const [input, setInput] = useState('DevToolkit');
    const [uppercase, setUppercase] = useState(false);
    const [hashes, setHashes] = useState({});
    const [copiedAlgo, setCopiedAlgo] = useState('');

    useEffect(() => {
        let active = true;
        if (!input) {
            setHashes({});
            return;
        }
        Promise.all(ALGOS.map(async (algo) => [algo, await digestText(input, algo)])).then(
            (entries) => {
                if (active) setHashes(Object.fromEntries(entries));
            }
        );
        return () => {
            active = false;
        };
    }, [input]);

    const handleCopy = (algo, value) => {
        const out = uppercase ? value.toUpperCase() : value;
        navigator.clipboard.writeText(out);
        setCopiedAlgo(algo);
        setTimeout(() => setCopiedAlgo(''), 1500);
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white">
                        Hash Generator
                    </h2>
                    <p className="text-sm text-slate-400">
                        Generate SHA-256, SHA-512, and SHA-1 digests locally using Web Crypto.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setUppercase((u) => !u)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition cursor-pointer ${uppercase
                                ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-300'
                                : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                            }`}
                    >
                        {uppercase ? 'UPPERCASE' : 'lowercase'}
                    </button>
                    <button
                        onClick={() => setInput('')}
                        className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-rose-400 hover:border-rose-500/40 transition cursor-pointer"
                    >
                        <Trash2 className="h-4 w-4" /> Clear
                    </button>
                </div>
            </div>

            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type or paste text to hash..."
                className="h-32 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-slate-200 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                spellCheck={false}
            />

            <div className="space-y-3">
                {ALGOS.map((algo) => {
                    const raw = hashes[algo] || '';
                    const value = uppercase ? raw.toUpperCase() : raw;
                    return (
                        <div
                            key={algo}
                            className="rounded-xl border border-slate-800 bg-[#05070e]/80 p-3.5"
                        >
                            <div className="mb-1.5 flex items-center justify-between">
                                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                                    {algo}
                                </span>
                                <button
                                    disabled={!value}
                                    onClick={() => handleCopy(algo, raw)}
                                    className="flex items-center gap-1 font-mono text-xs text-slate-400 hover:text-cyan-300 disabled:opacity-40 transition cursor-pointer"
                                >
                                    {copiedAlgo === algo ? (
                                        <>
                                            <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="h-3.5 w-3.5" /> Copy
                                        </>
                                    )}
                                </button>
                            </div>
                            <div className="break-all font-mono text-xs text-emerald-300 min-h-[18px]">
                                {value || '—'}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
