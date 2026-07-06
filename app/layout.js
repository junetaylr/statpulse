// app/layout.js
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "STATPULSE - Premium Sports Dashboard",
  description: "Real-time game analytics and standings",
};

export default function RootLayout({ children }) {
  // Mock live games for the top running ticker bar
  const tickerItems = [
    { away: "BOS", home: "MIA", awayScore: 106, homeScore: 112, status: "FINAL", live: false },
    { away: "LAL", home: "GSW", awayScore: 94, homeScore: 98, status: "Q4 - 1:04", live: true },
    { away: "NYK", home: "MIL", awayScore: 120, homeScore: 118, status: "FINAL", live: false },
    { away: "PHX", home: "DEN", awayScore: 82, homeScore: 88, status: "Q3 - 6:12", live: true },
    { away: "CHI", home: "PHI", awayScore: 102, homeScore: 105, status: "FINAL", live: false }
  ];

  return (
    <html lang="en">
      <body className="bg-[#0B0C0E] text-white antialiased min-h-screen flex flex-col selection:bg-red-600 selection:text-white">
        
        {/* 1. TOP SPORTS TICKER */}
        <div className="w-full bg-[#121417] border-b border-zinc-800 flex items-center space-x-3 overflow-x-auto py-2 px-6 scrollbar-none shrink-0 select-none">
          {tickerItems.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-3 bg-[#1A1D22] border border-zinc-800 px-3 py-1.5 rounded text-xs min-w-[155px] shrink-0 font-mono">
              <div className="space-y-0.5 flex-1">
                <div className="flex justify-between items-center gap-3">
                  <span className="font-semibold text-zinc-400 font-sans">{item.away}</span>
                  <span className={`font-bold ${item.awayScore > item.homeScore && !item.live ? 'text-red-500' : 'text-white'}`}>{item.awayScore}</span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="font-semibold text-zinc-400 font-sans">{item.home}</span>
                  <span className={`font-bold ${item.homeScore > item.awayScore && !item.live ? 'text-red-500' : 'text-white'}`}>{item.homeScore}</span>
                </div>
              </div>
              <div className="border-l border-zinc-700 h-6 pl-2.5 flex items-center justify-center">
                <span className={`text-[9px] font-black tracking-wider font-sans ${item.live ? 'text-red-500 animate-pulse' : 'text-zinc-500'}`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 2. MAIN NAVIGATION BAR */}
        <Navbar />

        {/* 3. DYNAMIC PAGES SLOT */}
        <main className="flex-1 p-4 md:p-6 max-w-screen-2xl mx-auto w-full">
          {children}
        </main>
      </body>
    </html>
  );
}