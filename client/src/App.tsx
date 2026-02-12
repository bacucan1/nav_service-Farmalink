import { useState, useCallback, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { ResultCard } from './components/ResultCard';
import { SuggestionList } from './components/SuggestionList';
import { fetchSearch, fetchSuggestions, getCurrentLocation } from './services/searchApi';
import { SuggestResponse, StrategyType } from './types';

export default function App() {
  const [response, setResponse] = useState<SuggestResponse | null>(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [isLive, setIsLive]     = useState(false);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string, strategy: StrategyType) => {
    setLoading(true); setError(null); setIsLive(false);
    try {
      setResponse(await fetchSearch(query, strategy, undefined, userLocation || undefined));
    } catch {
      setError('Error al conectar con el servicio. ¿Está corriendo la API en puerto 3000?');
    } finally {
      setLoading(false);
    }
  }, [userLocation]);

  const handleSuggest = useCallback(async (query: string) => {
    if (query.length < 2) return;
    setIsLive(true);
    try {
      setResponse(await fetchSuggestions(query));
    } catch { /* silencioso */ }
  }, []);

  useEffect(() => {
    const requestLocation = async () => {
      try {
        const location = await getCurrentLocation();
        setUserLocation(location);
        setLocationError(null);
      } catch (error) {
        setLocationError(error instanceof Error ? error.message : 'Error desconocido');
      }
    };

    requestLocation();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0f1117', color: '#e2e4f0', paddingBottom: 60 }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #1a1d27, #242736)',
        borderBottom: '1px solid #2d3148', padding: '24px 40px',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
            <span style={{ fontSize: '2rem' }}>🧭</span>
            <div>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Farmacias Cercanas</h1>
              <p style={{ color: '#7a7f99', fontSize: '0.82rem' }}>
                Medicamentos ordenados por distancia · Geolocalización activa
              </p>
            </div>
          </div>
          
          {locationError && (
            <div style={{ 
              padding: '10px 14px', 
              background: '#ef476f20', 
              border: '1px solid #ef476f40',
              borderRadius: 8, 
              color: '#ef476f', 
              marginBottom: 16,
              fontSize: '0.85rem'
            }}>
              📍 {locationError}
            </div>
          )}
          
          {userLocation && (
            <div style={{ 
              padding: '10px 14px', 
              background: '#06d6a020', 
              border: '1px solid #06d6a040',
              borderRadius: 8, 
              color: '#06d6a0', 
              marginBottom: 16,
              fontSize: '0.85rem'
            }}>
              📍 Ubicación obtenida: {userLocation.latitude.toFixed(4)}, {userLocation.longitude.toFixed(4)}
            </div>
          )}
          
          <SearchBar onSearch={handleSearch} onSuggest={handleSuggest} loading={loading} />
        </div>
      </header>

      {/* Content */}
      <main style={{ maxWidth: 900, margin: '32px auto', padding: '0 40px' }}>
        {error && (
          <div style={{ padding: 16, background: '#ef476f20', border: '1px solid #ef476f40',
            borderRadius: 10, color: '#ef476f', marginBottom: 24 }}>
            ⚠️ {error}
          </div>
        )}

        {response && (
          <>
            <div style={{ display: 'flex', gap: 16, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ color: '#7a7f99', fontSize: '0.83rem' }}>
                {isLive ? '⚡ Tiempo real' : '🔎 Búsqueda'} — "{response.query}"
              </span>
              <span style={{ color: '#06d6a0', fontWeight: 700 }}>
                {response.totalFound} resultado{response.totalFound !== 1 ? 's' : ''}
              </span>
              <span style={{ color: '#7a7f99', fontSize: '0.78rem' }}>
                {response.executionMs}ms ·{' '}
                {response.strategiesUsed.map(s => (
                  <code key={s} style={{ background: '#242736', padding: '1px 6px',
                    borderRadius: 4, marginRight: 4, fontSize: '0.72rem' }}>{s}</code>
                ))}
              </span>
            </div>

            {response.suggestions.length > 0 && (
              <div style={{ background: '#1a1d27', border: '1px solid #2d3148',
                borderRadius: 12, padding: '14px 20px', marginBottom: 20 }}>
                <SuggestionList
                  suggestions={response.suggestions}
                  onSelect={text => handleSearch(text, 'partial')}
                />
              </div>
            )}

            {response.results.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {response.results.map(r => <ResultCard key={r.product.id} result={r} />)}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#7a7f99' }}>
                <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
                <p>Sin resultados para "<strong style={{ color: '#e2e4f0' }}>{response.query}</strong>"</p>
                <p style={{ fontSize: '0.83rem', marginTop: 8 }}>Prueba con otra estrategia o un término diferente</p>
              </div>
            )}
          </>
        )}

        {!response && !loading && (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#7a7f99' }}>
              <div style={{ fontSize: '4rem', marginBottom: 16 }}>🏥</div>
              <p style={{ fontSize: '1.1rem', marginBottom: 8 }}>Busca medicamentos disponibles</p>
              <p style={{ fontSize: '0.83rem' }}>Prueba: ibuprofeno · paracetamol · analgésico · antibiótico</p>
            </div>
        )}
      </main>
    </div>
  );
}