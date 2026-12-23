import { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

export default function Base64Tool() {
    const [text, setText] = useState('');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const handleEncode = () => {
        setError('');
        try {
            setResult(btoa(unescape(encodeURIComponent(text))));
        } catch {
            setError('Failed to encode input.');
        }
    };

    const handleDecode = () => {
        setError('');
        try {
            setResult(decodeURIComponent(escape(atob(text.trim()))));
        } catch {
            setError('Invalid Base64 string.');
        }
    };

    return (
        <div className="space-y-4">
            <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white">
                    Base64 Encoder / Decoder
                </h2>
                <p className="text-sm text-slate-400">
                    Quickly encode or decode text strings and UTF-8 characters.
                </p>
            </div>

            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter plain text or Base64 string..."
                className="h-36 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-slate-200 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                spellCheck={false}
            />

            <div className="flex flex-wrap gap-2">
                <button
                    onClick={handleEncode}
                    className="flex items-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 neon-glow transition cursor-pointer"
                >
                    <ArrowRightLeft className="h-4 w-4" /> Encode to Base64
                </button>
                <button
                    onClick={handleDecode}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 hover:border-cyan-500/40 hover:text-white transition cursor-pointer"
                >
                    Decode Base64
                </button>
            </div>

            {error && (
                <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 font-mono text-sm text-rose-300">
                    {error}
                </div>
            )}

            {result && (
                <div>
                    <h3 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                        Result
                    </h3>
                    <textarea
                        readOnly
                        value={result}
                        className="h-36 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-emerald-300 outline-none"
                    />
                </div>
            )}
        </div>
    );
}
