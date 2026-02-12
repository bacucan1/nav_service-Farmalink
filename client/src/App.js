import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useCallback, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { ResultCard } from './components/ResultCard';
import { SuggestionList } from './components/SuggestionList';
import { fetchSearch, fetchSuggestions, getCurrentLocation } from './services/searchApi';
export default function App() {
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isLive, setIsLive] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [locationError, setLocationError] = useState(null);
    const handleSearch = useCallback(async (query, strategy) => {
        setLoading(true);
        setError(null);
        setIsLive(false);
        try {
            setResponse(await fetchSearch(query, strategy, undefined, userLocation || undefined));
        }
        catch {
            setError('Error al conectar con el servicio. ¿Está corriendo la API en puerto 3000?');
        }
        finally {
            setLoading(false);
        }
    }, [userLocation]);
    const handleSuggest = useCallback(async (query) => {
        if (query.length < 2)
            return;
        setIsLive(true);
        try {
            setResponse(await fetchSuggestions(query));
        }
        catch { /* silencioso */ }
    }, []);
    useEffect(() => {
        const requestLocation = async () => {
            try {
                const location = await getCurrentLocation();
                setUserLocation(location);
                setLocationError(null);
            }
            catch (error) {
                setLocationError(error instanceof Error ? error.message : 'Error desconocido');
            }
        };
        requestLocation();
    }, []);
    return (_jsxs("div", { style: { minHeight: '100vh', background: '#0f1117', color: '#e2e4f0', paddingBottom: 60 }, children: [_jsx("header", { style: {
                    background: 'linear-gradient(135deg, #1a1d27, #242736)',
                    borderBottom: '1px solid #2d3148', padding: '24px 40px',
                }, children: _jsxs("div", { style: { maxWidth: 900, margin: '0 auto' }, children: [_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }, children: [_jsx("span", { style: { fontSize: '2rem' }, children: "\uD83E\uDDED" }), _jsxs("div", { children: [_jsx("h1", { style: { fontSize: '1.4rem', fontWeight: 800 }, children: "Farmacias Cercanas" }), _jsx("p", { style: { color: '#7a7f99', fontSize: '0.82rem' }, children: "Medicamentos ordenados por distancia \u00B7 Geolocalizaci\u00F3n activa" })] })] }), locationError && (_jsxs("div", { style: {
                                padding: '10px 14px',
                                background: '#ef476f20',
                                border: '1px solid #ef476f40',
                                borderRadius: 8,
                                color: '#ef476f',
                                marginBottom: 16,
                                fontSize: '0.85rem'
                            }, children: ["\uD83D\uDCCD ", locationError] })), userLocation && (_jsxs("div", { style: {
                                padding: '10px 14px',
                                background: '#06d6a020',
                                border: '1px solid #06d6a040',
                                borderRadius: 8,
                                color: '#06d6a0',
                                marginBottom: 16,
                                fontSize: '0.85rem'
                            }, children: ["\uD83D\uDCCD Ubicaci\u00F3n obtenida: ", userLocation.latitude.toFixed(4), ", ", userLocation.longitude.toFixed(4)] })), _jsx(SearchBar, { onSearch: handleSearch, onSuggest: handleSuggest, loading: loading })] }) }), _jsxs("main", { style: { maxWidth: 900, margin: '32px auto', padding: '0 40px' }, children: [error && (_jsxs("div", { style: { padding: 16, background: '#ef476f20', border: '1px solid #ef476f40',
                            borderRadius: 10, color: '#ef476f', marginBottom: 24 }, children: ["\u26A0\uFE0F ", error] })), response && (_jsxs(_Fragment, { children: [_jsxs("div", { style: { display: 'flex', gap: 16, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }, children: [_jsxs("span", { style: { color: '#7a7f99', fontSize: '0.83rem' }, children: [isLive ? '⚡ Tiempo real' : '🔎 Búsqueda', " \u2014 \"", response.query, "\""] }), _jsxs("span", { style: { color: '#06d6a0', fontWeight: 700 }, children: [response.totalFound, " resultado", response.totalFound !== 1 ? 's' : ''] }), _jsxs("span", { style: { color: '#7a7f99', fontSize: '0.78rem' }, children: [response.executionMs, "ms \u00B7", ' ', response.strategiesUsed.map(s => (_jsx("code", { style: { background: '#242736', padding: '1px 6px',
                                                    borderRadius: 4, marginRight: 4, fontSize: '0.72rem' }, children: s }, s)))] })] }), response.suggestions.length > 0 && (_jsx("div", { style: { background: '#1a1d27', border: '1px solid #2d3148',
                                    borderRadius: 12, padding: '14px 20px', marginBottom: 20 }, children: _jsx(SuggestionList, { suggestions: response.suggestions, onSelect: text => handleSearch(text, 'partial') }) })), response.results.length > 0 ? (_jsx("div", { style: { display: 'flex', flexDirection: 'column', gap: 10 }, children: response.results.map(r => _jsx(ResultCard, { result: r }, r.product.id)) })) : (_jsxs("div", { style: { textAlign: 'center', padding: '60px 0', color: '#7a7f99' }, children: [_jsx("div", { style: { fontSize: '3rem', marginBottom: 12 }, children: "\uD83D\uDD0D" }), _jsxs("p", { children: ["Sin resultados para \"", _jsx("strong", { style: { color: '#e2e4f0' }, children: response.query }), "\""] }), _jsx("p", { style: { fontSize: '0.83rem', marginTop: 8 }, children: "Prueba con otra estrategia o un t\u00E9rmino diferente" })] }))] })), !response && !loading && (_jsxs("div", { style: { textAlign: 'center', padding: '80px 0', color: '#7a7f99' }, children: [_jsx("div", { style: { fontSize: '4rem', marginBottom: 16 }, children: "\uD83C\uDFE5" }), _jsx("p", { style: { fontSize: '1.1rem', marginBottom: 8 }, children: "Busca medicamentos disponibles" }), _jsx("p", { style: { fontSize: '0.83rem' }, children: "Prueba: ibuprofeno \u00B7 paracetamol \u00B7 analg\u00E9sico \u00B7 antibi\u00F3tico" })] }))] })] }));
}
