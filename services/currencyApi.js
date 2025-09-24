// manejar la API de tasas de cambio

const API_BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

export const obtenerTasaCambio = async (monedaOrigen, monedaDestino) => {
  if (monedaOrigen === monedaDestino) {
    return { tasa: 1, error: null };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/${monedaOrigen}`);
    const data = await response.json();
    
    if (data.rates && data.rates[monedaDestino]) {
      return { 
        tasa: data.rates[monedaDestino], 
        error: null 
      };
    } else {
      return { 
        tasa: 0, 
        error: 'No se pudo obtener la tasa de cambio' 
      };
    }
  } catch (error) {
    return { 
      tasa: 0, 
      error: 'Error de conexión a internet' 
    };
  }
};