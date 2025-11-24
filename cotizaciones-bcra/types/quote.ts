// --- Quote Types ---
export interface Quote {
  id: string;
  type: 'single' | 'paired';
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ style?: any }>;
  color: string;
  value?: number;
  change?: number;
  compra?: number;
  venta?: number;
  changeCompra?: number;
  changeVenta?: number;
}

export interface QuoteCardProps {
  title: string;
  subtitle: string;
  value: number;
  change: number;
  icon: React.ComponentType<{ style?: any }>;
  id: string;
}

export interface PairedQuoteCardProps {
  title: string;
  subtitle: string;
  compra: number;
  venta: number;
  changeCompra: number;
  changeVenta: number;
  icon: React.ComponentType<{ style?: any }>;
  id: string;
}