import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, useRef } from 'react';
const STRATEGIES = [
    { value: 'partial', label: '🔍 Parcial' },
    { value: 'exact', label: '🎯 Exacta' },
    { value: 'category', label: '🗂 Categoría' },
    { value: 'fuzzy', label: '🌀 Fuzzy' },
];
export function SearchBar({ onSearch, onSuggest, loading }) {
    const [query, setQuery] = useState('');
    const [strategy, setStrategy] = useState('partial');
    const debounceRef = useRef();
    useEffect(() => {
        clearTimeout(debounceRef.current);
        if (query.length >= 2) {
            debounceRef.current = setTimeout(() => onSuggest(query), 280);
        }
        return () => clearTimeout(debounceRef.current);
    }, [query, onSuggest]);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim())
            onSearch(query.trim(), strategy);
    };
    return (_jsxs("form", { onSubmit: handleSubmit, style: { display: 'flex', gap: 10, width: '100%' }, children: [_jsxs("div", { style: { position: 'relative', flex: 1 }, children: [_jsx("input", { type: "text", value: query, onChange: e => setQuery(e.target.value), placeholder: "Buscar producto... (ej: laptop, mouse, silla)", style: {
                            width: '100%', padding: '12px 44px 12px 16px',
                            borderRadius: 10, border: '2px solid #2d3148',
                            background: '#1a1d27', color: '#e2e4f0',
                            fontSize: '1rem', outline: 'none',
                        }, onFocus: e => (e.target.style.borderColor = '#6c63ff'), onBlur: e => (e.target.style.borderColor = '#2d3148') }), loading && (_jsx("span", { style: { position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)' }, children: "\u23F3" }))] }), _jsx("select", { value: strategy, onChange: e => setStrategy(e.target.value), style: {
                    padding: '12px 10px', borderRadius: 10, border: '2px solid #2d3148',
                    background: '#1a1d27', color: '#e2e4f0', fontSize: '0.85rem', cursor: 'pointer',
                }, children: STRATEGIES.map(s => (_jsx("option", { value: s.value, children: s.label }, s.value))) }), _jsx("button", { type: "submit", disabled: !query.trim() || loading, style: {
                    padding: '12px 24px', borderRadius: 10, border: 'none',
                    background: query.trim() ? '#6c63ff' : '#2d3148',
                    color: 'white', fontWeight: 700, cursor: query.trim() ? 'pointer' : 'not-allowed',
                }, children: "Buscar" })] }));
}
