// app/page.js
export default function ScoreboardPage() {
  const liveGames = [
    { id: 1, away: "Lakers", home: "Celtics", awayScore: 98, homeScore: 104, status: "4th Quarter - 2:14", quarters: { away: [24, 26, 28, 20], home: [28, 22, 30, 24] }, live: true },
    { id: 2, away: "Heat", home: "Knicks", awayScore: 92, homeScore: 88, status: "3rd Quarter - 8:45", quarters: { away: [30, 28, 34, 0], home: [25, 31, 32, 0] }, live: true },
    { id: 3, away: "Suns", home: "Nuggets", awayScore: 112, homeScore: 125, status: "Final", quarters: { away: [28, 30, 26, 28], home: [32, 34, 28, 31] }, live: false },
    { id: 4, away: "Warriors", home: "Kings", awayScore: 118, homeScore: 114, status: "Final", quarters: { away: [30, 28, 32, 28], home: [26, 34, 24, 30] }, live: false }
  ];

  return (
   <div className="max-w-7xl mx-auto px-6 space-y-10 mt-10">
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
      <h2 className="text-3xl font-bold tracking-tight text-white">
          NBA <span className="text-red-500">Scoreboard</span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {liveGames.map((game) => (
          /* LIQUID GLASS CARD CONTAINER */
          <div key={game.id} className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-7 flex justify-between items-center hover:border-red-500/30 hover:bg-white/[0.05] transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.35)] group">
            {/* Soft background ambient glow behind active cards */}
            {game.live && <div className="absolute -z-10 inset-0 bg-red-600/5 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />}

            {/* Team Names & Crisp Scores */}
            <div className="space-y-4 flex-1 pr-6">
              <div className="flex justify-between items-center">
                <span className="font-medium text-lg text-zinc-400 group-hover:text-white transition-colors duration-200">{game.away}</span>
                <span className={`font-black text-2xl tracking-tight font-mono ${game.awayScore > game.homeScore && !game.live ? 'text-red-500' : 'text-zinc-400'}`}>{game.awayScore}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg text-white">{game.home}</span>
                <span className={`font-black text-2xl tracking-tight font-mono ${game.homeScore > game.awayScore && !game.live ? 'text-red-500' : 'text-white'}`}>{game.homeScore}</span>
              </div>
              
              <div className="pt-2">
                <span className={`text-[11px] font-black px-3 py-1 rounded-full tracking-widest uppercase border ${
                  game.live 
                    ? 'bg-red-500/10 text-red-400 border-red-500/30 animate-pulse' 
                    : 'bg-white/5 text-zinc-400 border-white/5'
                }`}>
                  {game.status}
                </span>
              </div>
            </div>

            {/* Translucent Quarter Breakdown Column */}
            <div className="text-xs text-zinc-400 border-l border-white/10 pl-6 hidden sm:block font-mono">
              <table className="w-full table-fixed min-w-[180px]">
                <thead>
                  <tr className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest font-sans">
                    <th className="pb-2">1</th>
                    <th className="pb-2">2</th>
                    <th className="pb-2">3</th>
                    <th className="pb-2">4</th>
                    <th className="pb-2 text-zinc-300 font-black">TOT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/[0.04]">
                    {game.quarters.away.map((q, idx) => (
                      <td key={idx} className="text-center py-2.5 text-zinc-400">{q}</td>
                    ))}
                    <td className={`text-center py-2.5 font-bold text-base ${game.awayScore > game.homeScore ? 'text-red-500' : 'text-zinc-300'}`}>{game.awayScore}</td>
                  </tr>
                  <tr>
                    {game.quarters.home.map((q, idx) => (
                      <td key={idx} className="text-center py-2.5 text-zinc-500 font-normal">{q}</td>
                    ))}
                    <td className={`text-center py-2.5 font-black text-base ${game.homeScore > game.awayScore ? 'text-red-500' : 'text-white'}`}>{game.homeScore}</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}