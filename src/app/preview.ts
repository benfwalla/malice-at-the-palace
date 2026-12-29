import { getGames } from './schedule';
import { seasonName } from './season';

export function preview() {
  const game = getGames().find((g) => g.isUpcoming);
  if (!game?.fullDate)
    return { description: seasonName + ' · NY Urban Basketball schedule' };
  const date = game.fullDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const when =
    date + ' · ' + game.time.toUpperCase().replace(/(AM|PM)/, ' $1') + ' ET';
  return {
    game,
    when,
    description: `Next game: ${when} · ${game.location} · ${game.locationAddress} · vs. ${game.opponent}`,
  };
}
