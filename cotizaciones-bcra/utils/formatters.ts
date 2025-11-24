// --- Utility Functions ---

export const formatCurrency = (value: number): string => {
  if (typeof value !== 'number' || isNaN(value)) return '$ -';
  return `$${value.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatPercentage = (value: number): { text: string; color: string } => {
  // Como la API no provee variación, la dejamos en 0.00%
  const defaultChange = 0.00;
  const symbol = defaultChange > 0 ? '+' : '';
  const color = defaultChange > 0 ? '#10B981' : defaultChange < 0 ? '#EF4444' : '#6B7280';
  return {
    text: `${symbol}${defaultChange.toFixed(2)}%`,
    color
  };
};

// Función para asignar color de icono según el tipo de dólar
export const getIconColor = (type: string): string => {
    switch(type) {
        case 'oficial': return '#2563EB';
        case 'blue': return '#4F46E5';
        case 'bolsa': return '#059669';
        case 'cripto': return '#7C3AED';
        case 'tarjeta': return '#DC2626';
        default: return '#6B7280';
    }
}