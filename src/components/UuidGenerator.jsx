import { useState } from 'react';
import { RefreshCw, Copy, Check } from 'lucide-react';

function generateUuids(count, uppercase, noHyphens) {
    return Array.from({ length: count }, () => {
        let id = crypto.randomUUID();
        if (noHyphens) id = id.replace(/-/g, '');
        return uppercase ? id.toUpperCase() : id;
    });
}

export default function UuidGenerator() {
    const [count, setCount] = useState(5);
    const [uppercase, setUppercase] = useState(false);
    const [noHyphens, setNoHyphens] = useState(false);
    const [uuids, setUuids] = useState(() => generateUuids(5, false, false));
    const [copied, setCopied] = useState(false);

    const regenerate = (nextCount = count, nextUpper = uppercase, nextNoHyphens = noHyphens) => {
        setUuids(generateUuids(nextCount, nextUpper, nextNoHyphens));
    };

    const handleCopyAll = () => {
        navigator.clipboard.writeText(uuids.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white">
                        UUID v4 Generator
                    </h2>
                    <p className="text-sm text-slate-400">
                        Generate cryptographically secure random UUIDs in bulk.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        onClick={() => regenerate()}
                        className="flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 neon-glow transition cursor-pointer"
                    >
                        <RefreshCw className="h-4 w-4" /> Generate
                    </button>
                    <button
                        onClick={handleCopyAll}
                        className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-slate-200 hover:border-cyan-500/40 transition cursor-pointer"
                    >
                        {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                        {copied ? 'Copied All' : 'Copy All'}
                    </button>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-[#05070e]/70 p-3.5">
                <label className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <span>Count:</span>
                    <input
                        type="number"
                        min={1}
                        max={100}
                        value={count}
                        onChange={(e) => {
                            const val = Math.min(100, Math.max(1, Number(e.target.value) || 1));
                            setCount(val);
                            regenerate(val, uppercase, noHyphens);
                        }}
                        className="w-20 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-cyan-300 outline-none focus:border-cyan-400/70"
                    />
                </label>

                <button
                    onClick={() => {
                        const next = !uppercase;
                        setUppercase(next);
                        regenerate(count, next, noHyphens);
                    }}
                    className={`rounded-lg border px-3 py-1 font-mono text-xs transition cursor-pointer ${uppercase
                            ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-300'
                            : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                >
                    Uppercase
                </button>

                <button
                    onClick={() => {
                        const next = !noHyphens;
                        setNoHyphens(next);
                        regenerate(count, uppercase, next);
                    }}
                    className={`rounded-lg border px-3 py-1 font-mono text-xs transition cursor-pointer ${noHyphens
                            ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-300'
                            : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                >
                    Remove Hyphens
                </button>
            </div>

            <textarea
                readOnly
                value={uuids.join('\n')}
                className="h-72 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm leading-7 text-emerald-300 outline-none"
            />
        </div>
    );
}
