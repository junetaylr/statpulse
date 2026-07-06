import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. Grab the raw data from the external server over the internet
    const response = await fetch('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard', {
      next: { revalidate: 30 } // Cache data locally and check for fresh scores every 30 seconds
    });

    if (!response.ok) {
      throw new Error('Failed to fetch data from external source');
    }

    const data = await response.json();

    // 2. Loop through the raw data and restructure it into our clean dashboard format
    const liveGames = data.events.map((event) => {
      const competition = event.competitions[0];
      const home = competition.competitors.find(c => c.homeAway === 'home');
      const away = competition.competitors.find(c => c.homeAway === 'away');

      return {
        id: event.id,
        league: "NBA",
        status: event.status.type.state === 'in' ? 'LIVE' : event.status.type.state === 'post' ? 'FINAL' : 'UPCOMING',
        quarter: event.status.type.detail,
        time: event.status.displayClock || "",
        homeTeam: {
          name: home.team.displayName,
          score: parseInt(home.score) || 0,
          logo: "🏀"
        },
        awayTeam: {
          name: away.team.displayName,
          score: parseInt(away.score) || 0,
          logo: "🏀"
        }
      };
    });

    // 3. Send the clean data array straight to our frontend browser
    return NextResponse.json(liveGames);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve real-time scores' }, { status: 500 });
  }
}