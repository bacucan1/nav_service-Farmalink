import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const TYPE_CONFIG = {
    category: { icon: '🗂', color: '#ffd166' },
    related: { icon: '🔗', color: '#00d4aa' },
    correction: { icon: '✏️', color: '#ef476f' },
    popular: { icon: '🔥', color: '#ff9f1c' },
};
export function SuggestionList({ suggestions, onSelect }) {
    if (suggestions.length === 0)
        return null;
    return (_jsxs("div", { children: [_jsx("p", { style: { fontSize: '0.75rem', color: '#7a7f99', marginBottom: 10,
                    fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }, children: "\uD83D\uDCA1 Sugerencias contextuales" }), _jsx("div", { style: { display: 'flex', flexWrap: 'wrap', gap: 8 }, children: suggestions.map((s, i) => {
                    const cfg = TYPE_CONFIG[s.type] ?? TYPE_CONFIG.related;
                    return (_jsxs("button", { onClick: () => onSelect(s.text), style: {
                            padding: '6px 14px', borderRadius: 20,
                            border: `1px solid ${cfg.color}40`,
                            background: `${cfg.color}12`, color: cfg.color,
                            cursor: 'pointer', fontSize: '0.8rem',
                            display: 'flex', alignItems: 'center', gap: 6,
                        }, onMouseEnter: e => (e.currentTarget.style.background = `${cfg.color}25`), onMouseLeave: e => (e.currentTarget.style.background = `${cfg.color}12`), children: [_jsx("span", { children: cfg.icon }), _jsx("span", { children: s.text }), s.count > 1 && (_jsxs("span", { style: { opacity: 0.6, fontSize: '0.72rem' }, children: ["(", s.count, ")"] }))] }, i));
                }) })] }));
}
