import { teamId } from '../../season';
import { getGames } from '../../schedule';

export async function GET() {
  return Response.json({
    games: getGames(),
    teamId,
    fetchedAt: new Date().toISOString(),
  });
}
