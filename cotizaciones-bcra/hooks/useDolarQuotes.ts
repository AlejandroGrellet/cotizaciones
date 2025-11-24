import { useState, useEffect, useCallback } from 'react';
import { Quote } from '../types/quote';
import { mapApiQuote } from '../utils/apiMapper';

// --- Hook para obtener datos reales de la API ---
export const useDolarQuotes = () => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (retryCount = 0) => {
    setIsLoading(true);
    setError(null);
    const maxRetries = 3;
    const delay = 1000 * (2 ** retryCount); // Exponential backoff

    // Endpoints de la API para los 5 dólares requeridos
    const endpoints = [
        'oficial',
        'blue',
        'bolsa', // Dólar MEP
        'cripto',
        'tarjeta',
    ];
    const baseUrl = 'https://dolarapi.com/v1/dolares/';

    try {
        const fetchPromises = endpoints.map(endpoint => 
            fetch(baseUrl + endpoint, { method: 'GET' })
                .then(res => {
                    if (!res.ok) {
                        // Capturamos el error específico para logging
                        throw new Error(`HTTP error! status: ${res.status} for ${endpoint}`);
                    }
                    return res.json().then(data => ({ type: endpoint, data }));
                })
        );
        
        const results = await Promise.all(fetchPromises);

        const newQuotes = results
            .map(result => mapApiQuote(result.data, result.type))
            .filter((q): q is Quote => q !== null);
        
        setQuotes(newQuotes);
        setLastUpdated(new Date());
        setError(null);

    } catch (err) {
        console.error("Error fetching data:", err);
        // Implementar reintento con backoff exponencial
        if (retryCount < maxRetries) {
            console.log(`Retrying in ${delay / 1000}s... (Attempt ${retryCount + 1}/${maxRetries})`);
            await new Promise(resolve => setTimeout(resolve, delay));
            return fetchData(retryCount + 1);
        } else {
            setError('Error al cargar las cotizaciones. Intente nuevamente más tarde.');
        }

    } finally {
        setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    // Configurar una actualización automática cada 60 segundos (1 minuto)
    const intervalId = setInterval(fetchData, 60000);
    return () => clearInterval(intervalId);
  }, [fetchData]);

  return { quotes, isLoading, lastUpdated, fetchData, error };
};