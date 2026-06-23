// Template de como deve ser apenas um jogo
export interface PartidaData {
    id: string; //identificador da partida
    home_team_id: string;   // A API devolve o ID numérico do time, não o nome
    away_team_id: string;   
    home_score: string;     // A API devolve o placar como texto (string)
    away_score: string;
}

// NOVA ESTRUTURA: Como é um Time na API
export interface TimeData {
  id: string;
  name_en: string; // Nome do país em inglês (ex: "Brazil")
}

// 2. A interface da nossa tela (que junta Partida + Nome dos Times)
export interface PartidaComNomes extends PartidaData {
  home_team_name: string;
  away_team_name: string;
}

// Tipo para as informações do time
export interface Team {
  name: string;
  crestUrl?: string;
  crest_url?: string;
}

// Tipo abrangente para os dados da partida, cobrindo os padrões camelCase e snake_case
export interface Match {
  id?: string | number;
  home_team?: Team;
  homeTeam?: Team;
  away_team?: Team;
  awayTeam?: Team;
  home_score?: number | null;
  homeScore?: number | null;
  away_score?: number | null;
  awayScore?: number | null;
  kickoff?: {
    local?: { date: string };
    utc?: { date: string };
  };
  date?: string;
}

// Props esperadas pelo componente
export interface BrazilMatchesProps {
  loading: boolean;
  error: string | null;
  matches: Match[] | null;
}