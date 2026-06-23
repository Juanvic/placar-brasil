// Importamos as tipagens do nosso arquivo central de tipos
import type { PartidaData, TimeData } from '../types/match';

const BASE_URL_COPA = import.meta.env.VITE_API_BASE_URL_COPA;

// Busca na API da copa, o [] avisa que a API vai devolver uma lista de partidas
export const getPartidas = async (): Promise<PartidaData[]> => {
    const response = await fetch(`${BASE_URL_COPA}/get/games`);

    if (!response.ok) {
        throw new Error('Não foi possível obter as partidas.');
    }
    
    const data = await response.json();
    return data.games || [];
};

// NOVA FUNÇÃO: Busca os Times
export const getTimes = async (): Promise<TimeData[]> => {
  const response = await fetch(`${BASE_URL_COPA}/get/teams`);
  
  if (!response.ok) {
      throw new Error('Erro ao buscar as seleções participantes');
  }
  
  const data = await response.json();
  return data.teams || [];
};

// export const getBandeiras = async (): Promise<>