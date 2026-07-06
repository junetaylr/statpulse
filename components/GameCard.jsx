export default function GameCard({ game }) {
  const isLive = game.status === "LIVE";

  return (
    <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-red-500/40 hover:bg-white/[0.05] hover:-translate-y-1">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs font-bold tracking-widest uppercase text-zinc-400">
          {game.league}
        </span>

        <div className="flex items-center gap-2">
          {isLive && (
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          )}

          <span
            className={`text-xs font-semibold ${
              isLive ? "text-red-500" : "text-zinc-500"
            }`}
          >
            {game.quarter}
          </span>
        </div>
      </div>

      {/* Away Team */}
      <div className="flex items-center justify-between py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{game.awayTeam.logo}</span>

          <div>
           <p className="text-white text-lg font-semibold tracking-tight">
              {game.awayTeam.name}
            </p>
          </div>
        </div>

        <span className="text-3xl font-black text-white">
          {game.awayTeam.score}
        </span>
      </div>

      {/* Home Team */}
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{game.homeTeam.logo}</span>

          <div>
            <p className="text-white font-semibold">
              {game.homeTeam.name}
            </p>
          </div>
        </div>

        <span className="text-4xl font-bold text-white tracking-tight">
          {game.homeTeam.score}
        </span>
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs text-zinc-500">
          {isLive ? "LIVE GAME" : "FINAL"}
        </span>

        {isLive && (
          <span className="text-xs text-red-500 font-semibold">
            {game.time}
          </span>
        )}
      </div>

    </div>
  );
}