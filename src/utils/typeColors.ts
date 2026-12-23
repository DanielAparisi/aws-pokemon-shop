const TYPE_COLOR_MAP: Record<string, { bg: string; text: string }> = {
  grass: { bg: '#dcfce7', text: '#15803d' },
  fire: { bg: '#ffedd5', text: '#c2410c' },
  water: { bg: '#dbeafe', text: '#1d4ed8' },
  bug: { bg: '#ecfccb', text: '#4d7c0f' },
  normal: { bg: '#f1f5f9', text: '#475569' },
  poison: { bg: '#f3e8ff', text: '#7e22ce' },
  electric: { bg: '#fef9c3', text: '#a16207' },
  ground: { bg: '#fef3c7', text: '#b45309' },
  fairy: { bg: '#fce7f3', text: '#be185d' },
  fighting: { bg: '#fee2e2', text: '#b91c1c' },
  psychic: { bg: '#fae8ff', text: '#a21caf' },
  rock: { bg: '#e7e5e4', text: '#57534e' },
  ghost: { bg: '#ede9fe', text: '#6d28d9' },
  ice: { bg: '#cffafe', text: '#0e7490' },
  dragon: { bg: '#e0e7ff', text: '#4338ca' },
  flying: { bg: '#e0f2fe', text: '#0369a1' },
}

export function getTypeStyle(type: string) {
  return TYPE_COLOR_MAP[type] ?? { bg: '#f1f5f9', text: '#475569' }
}
