import { Quote } from '../types/quote';
import { DollarSign, TrendingUp, PiggyBank, Banknote, Landmark } from '../components/icons/Icons';

// Función para mapear el tipo de dólar de la API a la estructura de la app
export const mapApiQuote = (data: any, type: string): Quote | null => {
    let title = '';
    let subtitle = '';
    let icon = DollarSign;
    let color = '#6B7280';

    switch(type) {
        case 'oficial':
            title = 'Dólar Oficial';
            subtitle = 'Minorista / Banco Nación';
            icon = Landmark;
            break;
        case 'blue':
            title = 'Dólar Blue';
            subtitle = 'Informal / Paralelo';
            icon = DollarSign;
            break;
        case 'bolsa':
            title = 'Dólar MEP';
            subtitle = 'Bursátil / Bolsa';
            icon = TrendingUp;
            break;
        case 'cripto':
            title = 'Dólar Cripto';
            subtitle = 'Exchange / P2P';
            icon = Banknote;
            break;
        case 'tarjeta':
            title = 'Dólar Tarjeta';
            subtitle = 'Oficial + Impuestos';
            icon = PiggyBank;
            break;
        default:
            return null;
    }

    // La API de DolarApi.com usa 'venta' para Tarjeta, y 'compra'/'venta' para el resto.
    if (type === 'tarjeta') {
        return {
            id: type,
            type: 'single',
            title,
            subtitle,
            icon,
            color,
            value: data.venta || 0,
            change: 0,
        };
    } else {
        return {
            id: type,
            type: 'paired',
            title,
            subtitle,
            icon,
            color,
            compra: data.compra || 0,
            venta: data.venta || 0,
            changeCompra: 0,
            changeVenta: 0,
        };
    }
}