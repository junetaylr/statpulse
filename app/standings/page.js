// app/standings/page.js
'use client';

import { useState } from "react";
import { nbaTeamsData } from "../nbaData";

export default function StandingsPage() {
  const [viewMode, setViewMode] = useState('conference');

  const easternConference = nbaTeamsData.filter(team => team.conference === 'Eastern');
  const westernConference = nbaTeamsData.filter(team => team.conference === 'Western');

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-10 mt-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/5 pb-6 gap-6">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          NBA <span className="text-red-500">Standings</span>
        </h2>

        {/* View Toggle */}
        <div className="bg-white/[0.04] p-1.5 rounded-2xl flex space-x-1 border border-white/10 backdrop-blur-xl select-none shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
          <button
            onClick={() => setViewMode('conference')}
            className={`px-6 py-2 text-xs font-bold uppercase rounded-xl transition-all duration-300 ${
              viewMode === 'conference'
                ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.25)]'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Conference
          </button>

          <button
            onClick={() => setViewMode('league')}
            className={`px-6 py-2 text-xs font-bold uppercase rounded-xl transition-all duration-300 ${
              viewMode === 'league'
                ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.25)]'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            League
          </button>
        </div>
      </div>

      {/* Tables */}
      {viewMode === 'conference' ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
          <StandingsTable
            title="Eastern Conference"
            teams={easternConference}
            showConferenceBadge={false}
          />

          <StandingsTable
            title="Western Conference"
            teams={westernConference}
            showConferenceBadge={false}
          />
        </div>
      ) : (
        <StandingsTable
          title="Overall League Standings"
          teams={nbaTeamsData}
          showConferenceBadge={true}
        />
      )}
    </div>
  );
}

function StandingsTable({ title, teams, showConferenceBadge }) {
  return (
    <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]">

      {/* Table Header */}
      <div className="bg-white/[0.04] px-6 py-5 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-base font-semibold tracking-wide text-white">
          {title}
        </h3>

        <span className="text-[10px] bg-white/5 border border-white/10 text-zinc-400 px-3 py-1 rounded-full font-bold tracking-wider">
          {teams.length} TEAMS
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-[11px] font-bold uppercase text-zinc-500 bg-white/[0.01] border-b border-white/[0.04] select-none">
              <th className="px-6 py-3.5 w-44 min-w-[150px]">
                Team
              </th>
              <th className="px-3 py-3.5 text-center">W</th>
              <th className="px-3 py-3.5 text-center">L</th>
              <th className="px-3 py-3.5 text-center">PCT</th>
              <th className="px-3 py-3.5 text-center">GB</th>
              <th className="px-3 py-3.5 text-center hidden sm:table-cell">
                HOME
              </th>
              <th className="px-3 py-3.5 text-center hidden sm:table-cell">
                AWAY
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.03] text-zinc-300">
            {teams.map((team, index) => (
              <tr
                key={team.id}
                className="hover:bg-white/[0.03] transition-all duration-200 group"
              >
                <td className="px-6 py-3.5 font-bold text-white flex items-center space-x-3">
                  <span className="text-zinc-500 text-xs w-4 shrink-0 font-normal">
                    {index + 1}
                  </span>

                  <span className="truncate group-hover:text-white transition-colors duration-150">
                    {team.name}
                  </span>

                  {showConferenceBadge && (
                    <span
                      className={`text-[8px] px-1.5 py-0.5 rounded font-extrabold shrink-0 tracking-wider ${
                        team.conference === 'Eastern'
                          ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {team.conference[0]}
                    </span>
                  )}
                </td>

                <td className="px-3 py-3.5 text-center font-bold text-white">
                  {team.w}
                </td>

                <td className="px-3 py-3.5 text-center text-zinc-400">
                  {team.l}
                </td>

                <td className="px-3 py-3.5 text-center text-zinc-300">
                  {team.pct}
                </td>

                <td className="px-3 py-3.5 text-center text-zinc-500">
                  {team.gb}
                </td>

                <td className="px-3 py-3.5 text-center text-zinc-400 hidden sm:table-cell">
                  {team.home}
                </td>

                <td className="px-3 py-3.5 text-center text-zinc-400 hidden sm:table-cell">
                  {team.away}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
