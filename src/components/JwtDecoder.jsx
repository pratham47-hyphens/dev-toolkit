import { useState, useMemo } from 'react';

function decodeBase64Url(str) {
    try {
        const base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
        return JSON.stringify(JSON.parse(atob(padded)), null, 2);
    } catch {
        return null;
    }
}

export default function JwtDecoder() {
    const [token, setToken] = useState('');

    const decoded = useMemo(() => {
        const trimmed = token.trim();
        if (!trimmed) return null;
        const parts = trimmed.split('.');
        if (parts.length !== 3) {
            return { error: 'Invalid JWT format. A JWT must have 3 dot-separated parts.' };
        }
        const header = decodeBase64Url(parts[0]);
        const payload = decodeBase64Url(parts[1]);
        if (!header || !payload) {
            return { error: 'Could not decode token. Make sure it is valid Base64URL JSON.' };
        }
        return { header, payload };
    }, [token]);

    return (
        <div className="space-y-4">
            <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white">
                    JWT Decoder
                </h2>
                <p className="text-sm text-slate-400">
                    Decode JSON Web Tokens safely in your browser — nothing leaves your device.
                </p>
            </div>

            <textarea
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste your JWT here (eyJhbGciOiJIUzI1NiIs...)"
                className="h-28 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-amber-300 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                spellCheck={false}
            />

            {decoded?.error && (
                <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 font-mono text-sm text-rose-300">
                    {decoded.error}
                </div>
            )}

            {decoded && !decoded.error && (
                <div className="grid gap-4 md:grid-cols-2">
                    <div>
                        <h3 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-rose-400">
                            Header
                        </h3>
                        <pre className="h-64 overflow-auto rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-rose-300">
                            {decoded.header}
                        </pre>
                    </div>
                    <div>
                        <h3 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
                            Payload
                        </h3>
                        <pre className="h-64 overflow-auto rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-cyan-300">
                            {decoded.payload}
                        </pre>
                    </div>
                </div>
            )}
        </div>
    );
}
