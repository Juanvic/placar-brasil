import { useState, useEffect } from "react";
import "./Home.css";
import { teamTranslations } from "../constants/constants";
import { getPartidas, getTimes } from "../services/apiService";

import { type PartidaComNomes } from "../types/match";
import Footer from "../components/shared/Footer";

export default function Home() {
  const [partidas, setPartidas] = useState<PartidaComNomes[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadPartidas = async () => {
    setIsLoading(true);
    setErrorMsg(null); 

    try {
      const todosTimes = await getTimes();
      const todasPartidas = await getPartidas();

      // Partidas do Brasil que é o id 9
      const partidasBrasil = todasPartidas.filter(
        (game) => game.home_team_id === "9" || game.away_team_id === "9",
      );

      // Trocando ids por nomes dos times
      const partidasPreparadas = partidasBrasil.map((game) => {
        const timeDaCasa = todosTimes.find((t) => t.id === game.home_team_id);
        const timeVisitante = todosTimes.find(
          (t) => t.id === game.away_team_id,
        );

        return {
          ...game,
          home_team_name: timeDaCasa ? timeDaCasa.name_en : "Desconhecido",
          away_team_name: timeVisitante
            ? timeVisitante.name_en
            : "Desconhecido",
        };
      });

      // Salva na memória
      setPartidas(partidasPreparadas);
    } catch (error) {
      console.error("Erro ao carregar partidas:", error);
      setErrorMsg("Não foi possível carregar as partidas no momento.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPartidas();
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gray-100 flex items-center justify-center perspective-[1000px] p-6 dark:bg-black">
      {/* Bandeira do Brasil */}
      <div className="absolute inset-0 -z-10 w-full h-full flex select-none pointer-events-none">
        {/* Metade Verde */}
        <div
          className="w-1/2 h-full bg-[#009739] relative transform-3d"
          style={{
            animation: "wave 4s ease-in-out infinite alternate",
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,0.15) 0%, rgba(255,255,255,0.1) 50%, rgba(0,0,0,0.15) 100%)",
            backgroundSize: "200% 100%",
          }}
        />

        {/* Metade Amarela */}
        <div
          className="w-1/2 h-full bg-[#FEDD00] relative transform-3d"
          style={{
            animation: "wave 4s ease-in-out infinite alternate-reverse",
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,0.15) 0%, rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.15) 100%)",
            backgroundSize: "200% 100%",
          }}
        />

        <div className="absolute inset-0 bg-linear-to-tr from-black/20 via-transparent to-white/10 mix-blend-overlay" />
      </div>

      {/* Movimento da bandeira */}
      <style>{`
        @keyframes wave {
          0% {
            transform: rotateY(-3deg) skewY(1deg) scale(1.02);
            background-position: 0% 50%;
          }
          100% {
            transform: rotateY(3deg) skewY(-1deg) scale(1.02);
            background-position: 100% 50%;
          }
        }
      `}</style>

      <div className="max-w-3xl mx-auto">
        <div className="w-full mx-auto bg-[#002776]/95 rounded-2xl shadow-2xl border border-blue-400/20 p-6 backdrop-blur-md my-auto text-white ">
          <h1 className="dark:text-white text-3xl font-bold mb-2 drop-shadow-sm">
            🇧🇷 Placar Brasil na 🏆 Copa 2026
          </h1>

          <p className="text-white-400 mb-4 dark:text-gray-400 text-blue-200 text-sm">
            Confira o placar das partidas da seleção na copa do mundo de
            futebol 2026.
          </p>

          <button
            onClick={loadPartidas}
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded transition-colors"
          >
            {isLoading ? "Atualizando..." : "Atualizar Placar"}
          </button>

          {/* Carregamento */}
          {isLoading && (
            <p className="text-center mb-4 text-yellow-400 font-medium animate-pulse mt-4">
              Buscando as partidas do Brasil...
            </p>
          )}

          {/* Erro */}
          {errorMsg && <p className="text-red-300 mt-4">{errorMsg}</p>}

          {/* Lista de Partidas */}
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar mt-6">
            {partidas.length > 0
              ? partidas.map((game) => (
                  <div
                    key={game.id}
                    className=" bg-white p-4 rounded shadow-sm border border-green-200 flex justify-between items-center text-black"
                  >
                    {/* Nome do time da casa */}
                    <span
                      className={`font-semibold text-lg w-1/3 text-right ${game.home_team_id === "9" ? "text-green-600" : "text-yellow-700"}`}
                    >
                      {game.home_team_name}
                    </span>

                    {/* Placar */}
                    <span className="bg-gray-800 text-yellow-400 px-4 py-1 rounded font-bold text-xl mx-4">
                      {game.home_score} x {game.away_score}
                    </span>

                    {/* Nome do time visitante */}
                    <span
                      className={`font-semibold text-lg w-1/3 text-left ${game.away_team_id === "9" ? "text-green-600" : "text-yellow-700"}`}
                    >
                      {game.away_team_name}
                    </span>
                  </div>
                ))
              : !isLoading &&
                !errorMsg && (
                  <p className="text-center text-gray-500 dark:text-blue-200">
                    Nenhuma partida do Brasil encontrada no momento.
                  </p>
                )}
          </div>

        </div>
          <Footer />
      </div>
    </div>
  );
}
