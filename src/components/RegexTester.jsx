import { useState, useMemo } from 'react';
import { Trash2 } from 'lucide-react';

export default function RegexTester() {
    const [pattern, setPattern] = useState('[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}');
    const [flags, setFlags] = useState({ g: true, i: true, m: false });
    const [text, setText] = useState(
        'Contact support@devtoolkit.dev or admin@example.com for API access.\nBackup: ops@sub.domain.org'
    );

    const activeFlags = Object.entries(flags)
        .filter(([, enabled]) => enabled)
        .map(([flag]) => flag)
        .join('');

    const { segments, matches, error } = useMemo(() => {
        if (!pattern) {
            return { segments: [{ text, isMatch: false }], matches: [], error: '' };
        }
        try {
            const regex = new RegExp(pattern, activeFlags);
            const found = [];
            const parts = [];
            let lastIndex = 0;

            if (flags.g) {
                for (const match of text.matchAll(regex)) {
                    const start = match.index ?? 0;
                    if (match[0].length === 0) continue; // avoid infinite zero-width loops
                    if (start > lastIndex) {
                        parts.push({ text: text.slice(lastIndex, start), isMatch: false });
                    }
                    parts.push({ text: match[0], isMatch: true });
                    found.push({ value: match[0], index: start });
                    lastIndex = start + match[0].length;
                }
            } else {
                const match = text.match(regex);
                if (match && match[0].length > 0) {
                    const start = match.index ?? 0;
                    if (start > 0) parts.push({ text: text.slice(0, start), isMatch: false });
                    parts.push({ text: match[0], isMatch: true });
                    found.push({ value: match[0], index: start });
                    lastIndex = start + match[0].length;
                }
            }

            if (lastIndex < text.length) {
                parts.push({ text: text.slice(lastIndex), isMatch: false });
            }
            return { segments: parts, matches: found, error: '' };
        } catch (err) {
            return { segments: [{ text, isMatch: false }], matches: [], error: err.message };
        }
    }, [pattern, activeFlags, flags.g, text]);

    const toggleFlag = (f) => setFlags((prev) => ({ ...prev, [f]: !prev[f] }));

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white">
                        Regex Tester
                    </h2>
                    <p className="text-sm text-slate-400">
                        Test regular expressions in real time with highlighted matches.
                    </p>
                </div>

                <button
                    onClick={() => { setPattern(''); setText(''); }}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-rose-400 hover:border-rose-500/40 transition cursor-pointer"
                >
                    <Trash2 className="h-4 w-4" /> Clear
                </button>
            </div>

            {/* Pattern + Flags */}
            <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-1 min-w-[240px] items-center rounded-xl border border-slate-800 bg-[#05070e]/90 px-3 focus-within:border-cyan-400/70 focus-within:ring-1 focus-within:ring-cyan-400/30">
                    <span className="font-mono text-slate-500">/</span>
                    <input
                        type="text"
                        value={pattern}
                        onChange={(e) => setPattern(e.target.value)}
                        placeholder="Enter regex pattern..."
                        className="w-full bg-transparent px-2 py-2.5 font-mono text-sm text-cyan-300 outline-none"
                        spellCheck={false}
                    />
                    <span className="font-mono text-slate-500">/{activeFlags}</span>
                </div>

                <div className="flex gap-1.5">
                    {['g', 'i', 'm'].map((f) => (
                        <button
                            key={f}
                            onClick={() => toggleFlag(f)}
                            title={f === 'g' ? 'Global' : f === 'i' ? 'Case-insensitive' : 'Multiline'}
                            className={`rounded-lg border px-3 py-2 font-mono text-xs font-semibold uppercase transition cursor-pointer ${flags[f]
                                    ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-300 neon-glow'
                                    : 'border-slate-800 bg-slate-900 text-slate-500 hover:text-slate-200'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {error && (
                <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 font-mono text-sm text-rose-300">
                    Invalid Regex: {error}
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <h3 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                        Test String
                    </h3>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste text to test against your pattern..."
                        className="h-56 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-slate-200 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                        spellCheck={false}
                    />
                </div>

                <div>
                    <div className="mb-1.5 flex items-center justify-between">
                        <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                            Highlighted Preview
                        </h3>
                        <span className="font-mono text-xs text-slate-400">
                            {matches.length} {matches.length === 1 ? 'match' : 'matches'}
                        </span>
                    </div>
                    <div className="h-56 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-slate-300">
                        {segments.map((seg, idx) =>
                            seg.isMatch ? (
                                <mark
                                    key={idx}
                                    className="rounded bg-cyan-400/25 px-0.5 text-cyan-200 ring-1 ring-cyan-400/50"
                                >
                                    {seg.text}
                                </mark>
                            ) : (
                                <span key={idx}>{seg.text}</span>
                            )
                        )}
                    </div>
                </div>
            </div>

            {matches.length > 0 && (
                <div className="rounded-xl border border-slate-800 bg-[#05070e]/70 p-4">
                    <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                        Match List
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {matches.map((m, i) => (
                            <span
                                key={i}
                                className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                            >
                                <span className="text-slate-500">#{i + 1}</span> {m.value}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
