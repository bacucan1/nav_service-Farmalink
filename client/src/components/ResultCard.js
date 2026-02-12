import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const MATCH_COLORS = {
    exact: '#06d6a0',
    partial: '#6c63ff',
    category: '#ffd166',
    fuzzy: '#ef476f',
    tag: '#118ab2',
};
const MATCH_LABELS = {
    exact: '🎯 Exacto',
    partial: '🔍 Parcial',
    category: '🗂 Categoría',
    fuzzy: '🌀 Fuzzy',
    tag: '🏷 Tag',
};
export function ResultCard({ result }) {
    const { product, score, matchType, distance } = result;
    const color = MATCH_COLORS[matchType] ?? '#6c63ff';
    return (_jsxs("div", { style: {
            background: '#1a1d27', border: '1px solid #2d3148',
            borderRadius: 12, padding: '16px 20px',
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-start', gap: 12,
        }, onMouseEnter: e => (e.currentTarget.style.borderColor = color), onMouseLeave: e => (e.currentTarget.style.borderColor = '#2d3148'), children: [_jsxs("div", { style: { flex: 1 }, children: [_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }, children: [_jsx("strong", { style: { fontSize: '0.95rem' }, children: product.name }), _jsx("span", { style: {
                                    padding: '2px 8px', borderRadius: 20, fontSize: '0.7rem',
                                    background: `${color}20`, color, fontWeight: 700,
                                }, children: MATCH_LABELS[matchType] }), distance !== undefined && (_jsxs("span", { style: {
                                    padding: '2px 8px', borderRadius: 20, fontSize: '0.7rem',
                                    background: '#06d6a020', color: '#06d6a0', fontWeight: 700,
                                }, children: ["\uD83D\uDCCD ", distance.toFixed(1), " km"] }))] }), _jsx("p", { style: { color: '#7a7f99', fontSize: '0.82rem', marginBottom: 8 }, children: product.description }), product.location && (_jsxs("div", { style: {
                            background: '#242736',
                            padding: '8px 12px',
                            borderRadius: 8,
                            marginBottom: 8,
                            fontSize: '0.8rem',
                            color: '#06d6a0'
                        }, children: [_jsxs("strong", { children: ["\uD83C\uDFE5 ", product.location.pharmacy] }), _jsx("br", {}), "\uD83D\uDCCD ", product.location.address, _jsx("br", {}), "\uD83D\uDCE6 Stock: ", product.location.stock, " unidades"] })), _jsxs("div", { style: { display: 'flex', gap: 6, flexWrap: 'wrap' }, children: [_jsx("span", { style: { background: '#242736', padding: '2px 8px', borderRadius: 6, fontSize: '0.72rem', color: '#ffd166' }, children: product.category }), _jsx("span", { style: { background: '#242736', padding: '2px 8px', borderRadius: 6, fontSize: '0.72rem', color: '#7a7f99' }, children: product.subcategory }), product.tags.slice(0, 3).map(tag => (_jsxs("span", { style: { background: '#242736', padding: '2px 8px', borderRadius: 6, fontSize: '0.72rem', color: '#7a7f99' }, children: ["#", tag] }, tag)))] })] }), _jsxs("div", { style: { textAlign: 'right', minWidth: 80 }, children: [_jsxs("div", { style: { fontWeight: 700, fontSize: '1rem' }, children: ["$", product.price.toFixed(2)] }), _jsxs("div", { style: { color: '#ffd166', fontSize: '0.78rem' }, children: ["\u2605 ", product.rating] }), _jsxs("div", { style: { marginTop: 6, fontSize: '0.72rem', color }, children: [(score * 100).toFixed(0), "% relevancia"] })] })] }));
}
