import { useState } from 'react';
import { Copy, Check, Trash2, Sparkles, Minimize2 } from 'lucide-react';

const KEYWORDS = [
    'select', 'from', 'where', 'group by', 'order by', 'having', 'limit', 'offset',
    'inner join', 'left join', 'right join', 'full join', 'cross join', 'join', 'on',
    'union all', 'union', 'insert into', 'values', 'update', 'set', 'delete from',
    'create table', 'alter table', 'drop table', 'and', 'or', 'as', 'in', 'is null',
    'is not null', 'not null', 'distinct', 'case', 'when', 'then', 'else', 'end',
    'asc', 'desc', 'between', 'like'
];

const NEWLINE_CLAUSES = [
    'SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET',
    'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'CROSS JOIN', 'JOIN',
    'UNION ALL', 'UNION', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM'
];

function formatSql(raw) {
    let sql = raw.replace(/\s+/g, ' ').trim();
    if (!sql) return '';

    // Uppercase known SQL keywords (longest first to match multi-word clauses)
    const sorted = [...KEYWORDS].sort((a, b) => b.length - a.length);
    for (const kw of sorted) {
        const regex = new RegExp(`\\b${kw}\\b`, 'gi');
        sql = sql.replace(regex, kw.toUpperCase());
    }

    // Insert newlines before major clauses
    const clauseRegex = new RegExp(`\\b(${NEWLINE_CLAUSES.join('|')})\\b`, 'g');
    sql = sql.replace(clauseRegex, '\n$1').trim();

    // Indent AND / OR conditions
    sql = sql.replace(/\b(AND|OR)\b/g, '\n  $1');

    // Put comma-separated SELECT columns on clean indented lines
    const lines = sql.split('\n').map((line) => {
        if (line.startsWith('SELECT ')) {
            return 'SELECT\n  ' + line.slice(7).split(',').map((p) => p.trim()).join(',\n  ');
        }
        return line;
    });

    return lines.join('\n');
}

export default function SqlFormatter() {
    const [input, setInput] = useState(
        'select id, name, email from users inner join orders on users.id = orders.user_id where orders.status = "paid" and users.active = 1 order by orders.created_at desc limit 20;'
    );
    const [copied, setCopied] = useState(false);

    const handleFormat = () => setInput(formatSql(input));
    const handleMinify = () => setInput(input.replace(/\s+/g, ' ').trim());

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
                        SQL Formatter
                    </h2>
                    <p className="text-sm text-slate-400">
                        Uppercase keywords, clean indentation, and readable query blocks.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={handleFormat}
                        className="flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 neon-glow transition cursor-pointer"
                    >
                        <Sparkles className="h-4 w-4" /> Format
                    </button>
                    <button
                        onClick={handleMinify}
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
                placeholder="Paste raw SQL query here..."
                className="h-96 w-full rounded-xl border border-slate-800 bg-[#05070e]/90 p-4 font-mono text-sm text-cyan-200 outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 transition-all"
                spellCheck={false}
            />
        </div>
    );
}
