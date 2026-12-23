import { useState, useMemo } from 'react';

const PRESETS = [
    { label: 'Every minute', expr: '* * * * *' },
    { label: 'Every 15 min', expr: '*/15 * * * *' },
    { label: 'Hourly', expr: '0 * * * *' },
    { label: 'Daily 9 AM', expr: '0 9 * * *' },
    { label: 'Weekdays 9 AM', expr: '0 9 * * 1-5' },
    { label: 'Monthly 1st', expr: '0 0 1 * *' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function describeField(val, label, names = null) {
    if (val === '*') return `every ${label}`;
    if (val.startsWith('*/')) return `every ${val.slice(2)} ${label}s`;
    if (names && /^\d+$/.test(val)) {
        const idx = Number(val);
        if (names[idx]) return names[idx];
    }
    return `${label} ${val}`;
}

export default function CronParser() {
    const [expr, setExpr] = useState('*/15 9-17 * * 1-5');

    const parsed = useMemo(() => {
        const parts = expr.trim().split(/\s+/);
        if (parts.length !== 5) {
            return { error: 'Enter a standard 5-field cron expression: Minute Hour Day Month Weekday.' };
        }
        const [min, hour, dom, month, dow] = parts;
        const summary = `Runs at ${describeField(min, 'minute')}, during ${describeField(hour, 'hour')}, on ${describeField(dom, 'day of month')}, in ${describeField(month, 'month', ['', ...MONTHS])}, on ${describeField(dow, 'weekday', DAYS)}.`;
        return {
            summary,
            fields: [
                { label: 'Minute', range: '0–59', value: min },
                { label: 'Hour', range: '0–23', value: hour },
                { label: 'Day (Month)', range: '1–31', value: dom },
                { label: 'Month', range: '1–12', value: month },
                { label: 'Day (Week)', range: '0–6', value: dow },
            ],
        };
    }, [expr]);

    return (
        <div className="space-y-4">
            <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white">
                    Cron Expression Parser
                </h2>
                <p className="text-sm text-slate-400">
                    Decode 5-field cron schedules into plain English with quick presets.
                </p>
            </div>

            <input
                type="text"
                value={expr}
                onChange={(e) => setExpr(e.target.value)}
                placeholder="* * * * *"
                className="w-full rounded-xl border border-slate-800 bg-[#05070e]/90 px-4 py-3 font-mono text-lg tracking-widest text-cyan-300 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                spellCheck={false}
            />

            <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                    <button
                        key={p.expr}
                        onClick={() => setExpr(p.expr)}
                        className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition cursor-pointer"
                    >
                        {p.label}
                    </button>
                ))}
            </div>

            {parsed.error ? (
                <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 font-mono text-sm text-rose-300">
                    {parsed.error}
                </div>
            ) : (
                <>
                    <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100">
                        {parsed.summary}
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                        {parsed.fields.map((f) => (
                            <div
                                key={f.label}
                                className="rounded-xl border border-slate-800 bg-[#05070e]/80 p-3 text-center"
                            >
                                <div className="font-mono text-base font-bold text-emerald-300">{f.value}</div>
                                <div className="mt-1 text-xs font-medium text-slate-300">{f.label}</div>
                                <div className="font-mono text-[10px] text-slate-500">{f.range}</div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
