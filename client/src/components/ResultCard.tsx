import { SearchResult } from '../types';

interface Props { result: SearchResult; }

const MATCH_COLORS: Record<string, string> = {
  exact:    '#06d6a0',
  partial:  '#6c63ff',
  category: '#ffd166',
  fuzzy:    '#ef476f',
  tag:      '#118ab2',
};

const MATCH_LABELS: Record<string, string> = {
  exact:    '🎯 Exacto',
  partial:  '🔍 Parcial',
  category: '🗂 Categoría',
  fuzzy:    '🌀 Fuzzy',
  tag:      '🏷 Tag',
};

export function ResultCard({ result }: Props) {
  const { product, score, matchType, distance } = result;
  const color = MATCH_COLORS[matchType] ?? '#6c63ff';

  return (
    <div
      style={{
        background: '#1a1d27', border: '1px solid #2d3148',
        borderRadius: 12, padding: '16px 20px',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', gap: 12,
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = color)}
      onMouseLeave={e => (e.currentTarget.style.borderColor = '#2d3148')}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <strong style={{ fontSize: '0.95rem' }}>{product.name}</strong>
          <span style={{
            padding: '2px 8px', borderRadius: 20, fontSize: '0.7rem',
            background: `${color}20`, color, fontWeight: 700,
          }}>
            {MATCH_LABELS[matchType]}
          </span>
          {distance !== undefined && (
            <span style={{
              padding: '2px 8px', borderRadius: 20, fontSize: '0.7rem',
              background: '#06d6a020', color: '#06d6a0', fontWeight: 700,
            }}>
              📍 {distance.toFixed(1)} km
            </span>
          )}
        </div>
        <p style={{ color: '#7a7f99', fontSize: '0.82rem', marginBottom: 8 }}>
          {product.description}
        </p>
        {product.location && (
          <div style={{ 
            background: '#242736', 
            padding: '8px 12px', 
            borderRadius: 8, 
            marginBottom: 8,
            fontSize: '0.8rem',
            color: '#06d6a0'
          }}>
            <strong>🏥 {product.location.pharmacy}</strong><br />
            📍 {product.location.address}<br />
            📦 Stock: {product.location.stock} unidades
          </div>
        )}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ background: '#242736', padding: '2px 8px', borderRadius: 6, fontSize: '0.72rem', color: '#ffd166' }}>
            {product.category}
          </span>
          <span style={{ background: '#242736', padding: '2px 8px', borderRadius: 6, fontSize: '0.72rem', color: '#7a7f99' }}>
            {product.subcategory}
          </span>
          {product.tags.slice(0, 3).map(tag => (
            <span key={tag} style={{ background: '#242736', padding: '2px 8px', borderRadius: 6, fontSize: '0.72rem', color: '#7a7f99' }}>
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'right', minWidth: 80 }}>
        <div style={{ fontWeight: 700, fontSize: '1rem' }}>${product.price.toFixed(2)}</div>
        <div style={{ color: '#ffd166', fontSize: '0.78rem' }}>★ {product.rating}</div>
        <div style={{ marginTop: 6, fontSize: '0.72rem', color }}>
          {(score * 100).toFixed(0)}% relevancia
        </div>
      </div>
    </div>
  );
}