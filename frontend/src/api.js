import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

// Envia o JWT em toda requisição autenticada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const errorMessage = (err) => err.response?.data?.error || 'Erro de conexão com o servidor';

// ---------- APIs externas ----------

// ViaCEP: preenche endereço a partir do CEP
export async function buscarCep(cep) {
  const limpo = cep.replace(/\D/g, '');
  if (limpo.length !== 8) return null;
  const { data } = await axios.get(`https://viacep.com.br/ws/${limpo}/json/`);
  return data.erro ? null : data;
}

// Open-Meteo: previsão do tempo (geocoding + forecast), sem chave de API
export async function buscarClima(cidade, dataISO) {
  try {
    const geo = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: { name: cidade, count: 1, language: 'pt' },
    });
    const lugar = geo.data.results?.[0];
    if (!lugar) return null;
    const dia = new Date(dataISO).toLocaleDateString('sv-SE'); // AAAA-MM-DD no fuso local
    const { data } = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: lugar.latitude,
        longitude: lugar.longitude,
        daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max',
        timezone: 'auto',
        start_date: dia,
        end_date: dia,
      },
    });
    const d = data.daily;
    return { max: d.temperature_2m_max[0], min: d.temperature_2m_min[0], chuva: d.precipitation_probability_max[0] };
  } catch {
    return null; // fora do período de previsão (~16 dias) ou erro
  }
}
