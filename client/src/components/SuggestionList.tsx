import { Suggestion } from '../types';

interface Props {
  suggestions: Suggestion[];
  onSelect: (text: string) => void;
}

const TYPE_CONFIG: Record<string, { icon: string; color: string }> = {
  category:   { icon: '🗂', color: '#ffd166' },
  related:    { icon: '🔗', color: '#00d4aa' },
  correction: { icon: '✏️', color: '#ef476f' },
  popular:    { icon: '🔥', color: '#ff9f1c' },
};

export function SuggestionList({ suggestions, onSelect }: Props) {
  if (suggestions.length === 0) return null;

  return (
    <div>
      <p style={{ fontSize: '0.75rem', color: '#7a7f99', marginBottom: 10,
        fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        💡 Sugerencias contextuales
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {suggestions.map((s, i) => {
          const cfg = TYPE_CONFIG[s.type] ?? TYPE_CONFIG.related;
          return (
            <button
              key={i}
              onClick={() => onSelect(s.text)}
              style={{
                padding: '6px 14px', borderRadius: 20,
                border: `1px solid ${cfg.color}40`,
                background: `${cfg.color}12`, color: cfg.color,
                cursor: 'pointer', fontSize: '0.8rem',
                display: 'flex', alignItems: 'center', gap: 6,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = `${cfg.color}25`)}
              onMouseLeave={e => (e.currentTarget.style.background = `${cfg.color}12`)}
            >
              <span>{cfg.icon}</span>
              <span>{s.text}</span>
              {s.count > 1 && (
                <span style={{ opacity: 0.6, fontSize: '0.72rem' }}>({s.count})</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}