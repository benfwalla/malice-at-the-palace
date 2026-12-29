'use client';

import { seasonName, teamUrl } from './season';
import { useEffect, useState } from 'react';
import { Poster } from './poster';

interface Game {
  date: string;
  fullDate: string | null;
  location: string;
  locationCode: string;
  locationAddress: string;
  locationNotes: string;
  time: string;
  opponent: string;
  isUpcoming: boolean;
  isNoGame: boolean;
}

interface ScheduleData {
  games: Game[];
  teamId: string;
  fetchedAt: string;
}

const MONTH_NAMES = [
  '',
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const DATE_RE = /(\w+)\s+(\d{1,2})\/(\d{1,2})/;

function getRelativeTime(dateStr: string | null): string | null {
  if (!dateStr) return null;
  const gameDate = new Date(dateStr);
  const now = new Date();
  const nyNow = new Date(
    now.toLocaleString('en-US', { timeZone: 'America/New_York' }),
  );
  const gameDay = Date.UTC(
    gameDate.getUTCFullYear(),
    gameDate.getUTCMonth(),
    gameDate.getUTCDate(),
  );
  const todayDay = Date.UTC(
    nyNow.getFullYear(),
    nyNow.getMonth(),
    nyNow.getDate(),
  );
  const diffDays = Math.round((gameDay - todayDay) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return null;
  if (diffDays === 0) return 'TODAY';
  if (diffDays === 1) return 'TOMORROW';
  if (diffDays < 7) return `IN ${diffDays} DAYS`;
  return null;
}

function getGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

function getAppleMapsUrl(address: string): string {
  return `https://maps.apple.com/?q=${encodeURIComponent(address)}`;
}

type CalendarProvider = 'google' | 'apple';
type MapProvider = 'google' | 'apple';

// Shared time math for calendar links: returns start/end as {year, month, day, hours, minutes}
// with a 1h30m default duration, or null when the game has no parseable date/time.
function getGameTimes(game: Game) {
  if (!game.fullDate) return null;
  const timeMatch = game.time.match(/(\d{1,2}):(\d{2})(am|pm)/i);
  if (!timeMatch) return null;

  const gameDate = new Date(game.fullDate);
  let hours = parseInt(timeMatch[1]);
  const minutes = parseInt(timeMatch[2]);
  const ampm = timeMatch[3].toLowerCase();
  if (ampm === 'pm' && hours !== 12) hours += 12;
  if (ampm === 'am' && hours === 12) hours = 0;

  const year = gameDate.getUTCFullYear();
  const month = gameDate.getUTCMonth() + 1;
  const day = gameDate.getUTCDate();

  // 1h30m duration, rolling minutes/hours over cleanly
  let endHours = hours + 1;
  let endMinutes = minutes + 30;
  if (endMinutes >= 60) {
    endMinutes -= 60;
    endHours += 1;
  }

  return { year, month, day, hours, minutes, endHours, endMinutes };
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function getGoogleCalendarUrl(game: Game): string {
  const t = getGameTimes(game);
  if (!t) return '#';

  const startStr = `${t.year}${pad(t.month)}${pad(t.day)}T${pad(t.hours)}${pad(t.minutes)}00`;
  const endStr = `${t.year}${pad(t.month)}${pad(t.day)}T${pad(t.endHours)}${pad(t.endMinutes)}00`;

  const title = `Malice at the Palace vs ${game.opponent}`;
  const location = game.locationAddress || game.location;
  const details = `NY Urban League Basketball\n${game.location}${game.locationNotes ? '\n' + game.locationNotes : ''}`;

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startStr}/${endStr}&ctz=America/New_York&location=${encodeURIComponent(location)}&details=${encodeURIComponent(details)}`;
}

// Apple Calendar has no add-event URL scheme, so we link to a server route that
// returns a real .ics file with a text/calendar content-type. A hosted URL is opened
// reliably everywhere (Safari, in-app webviews, Android, desktop), unlike a `data:`
// URI which silently fails inside in-app browsers and some non-Safari browsers.
function getAppleCalendarUrl(game: Game): string {
  if (!getGameTimes(game)) return '#';
  const params = new URLSearchParams({
    opponent: game.opponent,
    date: game.fullDate ?? '',
    time: game.time,
    location: game.location,
    address: game.locationAddress ?? '',
    notes: game.locationNotes ?? '',
  });
  return `/api/calendar?${params.toString()}`;
}

const CAL_KEY = 'matp-calendar-pref';
const MAP_KEY = 'matp-map-pref';

function SettingsMenu({
  calPref,
  mapPref,
  onCalChange,
  onMapChange,
}: {
  calPref: CalendarProvider;
  mapPref: MapProvider;
  onCalChange: (v: CalendarProvider) => void;
  onMapChange: (v: MapProvider) => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const optionClass = (active: boolean) =>
    `flex-1 px-3 py-1.5 rounded-md font-mono text-xs transition-colors cursor-pointer ${
      active
        ? 'bg-[var(--foreground)] text-[var(--background)]'
        : 'text-[var(--muted)] hover:text-[var(--foreground)]'
    }`;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="p-2 underline rounded-md text-[var(--muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
        aria-label="Settings"
        aria-expanded={open}
      >
        Preferences
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-64 z-20 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg  p-4">
            <div className="font-display text-sm mb-3 text-[var(--foreground)]">
              PREFERENCES
            </div>

            <div className="mb-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Calendar
              </div>
              <div className="flex gap-1 p-1 bg-[var(--background)] rounded-lg">
                <button
                  className={optionClass(calPref === 'google')}
                  onClick={() => onCalChange('google')}
                >
                  Google
                </button>
                <button
                  className={optionClass(calPref === 'apple')}
                  onClick={() => onCalChange('apple')}
                >
                  Apple
                </button>
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mb-1.5">
                Maps
              </div>
              <div className="flex gap-1 p-1 bg-[var(--background)] rounded-lg">
                <button
                  className={optionClass(mapPref === 'google')}
                  onClick={() => onMapChange('google')}
                >
                  Google
                </button>
                <button
                  className={optionClass(mapPref === 'apple')}
                  onClick={() => onMapChange('apple')}
                >
                  Apple
                </button>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-[var(--border)] font-mono text-[10px] text-[var(--muted)]">
              Saved on this device.
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function GameRow({
  game,
  isNext,
  calPref,
  mapPref,
}: {
  game: Game;
  isNext: boolean;
  calPref: CalendarProvider;
  mapPref: MapProvider;
}) {
  const [expanded, setExpanded] = useState(isNext);
  const [, day, month, num] = game.date.match(DATE_RE) || [];
  const relative = isNext && getRelativeTime(game.fullDate);
  const date = (
    <strong>
      {MONTH_NAMES[Number(month)]} {num}
    </strong>
  );
  if (game.isNoGame) return <div className="bye">{date} No game this week</div>;
  const apple = calPref === 'apple';
  return (
    <article className={isNext ? 'next' : ''}>
      <div className="match">
        <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <span>
            {date}
            {day}
          </span>
          <span>
            <strong>{game.opponent}</strong>
            {game.time} {relative && ' · ' + relative}
            {!expanded && <small className="block">{game.location}</small>}
          </span>
          <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <a
          className="calendar"
          href={apple ? getAppleCalendarUrl(game) : getGoogleCalendarUrl(game)}
          target={apple ? undefined : '_blank'}
          rel="noopener noreferrer"
        >
          Add to {apple ? 'Apple' : 'Google'} Calendar
        </a>
      </div>
      {expanded && (
        <div className="venue">
          <strong>{game.location}</strong>
          <p>{game.locationAddress}</p>
          <p>{game.locationNotes}</p>
          {game.locationAddress && (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={
                mapPref === 'apple'
                  ? getAppleMapsUrl(game.locationAddress)
                  : getGoogleMapsUrl(game.locationAddress)
              }
            >
              {mapPref === 'apple' ? 'Apple' : 'Google'} Maps ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Home() {
  const [schedule, setSchedule] = useState<ScheduleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [calPref, setCalPref] = useState<CalendarProvider>('google');
  const [mapPref, setMapPref] = useState<MapProvider>('google');

  // Load saved preferences from this device (falls back to Google defaults).
  useEffect(() => {
    const savedCal = localStorage.getItem(CAL_KEY);
    if (savedCal === 'apple' || savedCal === 'google') setCalPref(savedCal);
    const savedMap = localStorage.getItem(MAP_KEY);
    if (savedMap === 'apple' || savedMap === 'google') setMapPref(savedMap);
  }, []);

  const updateCalPref = (v: CalendarProvider) => {
    setCalPref(v);
    localStorage.setItem(CAL_KEY, v);
  };
  const updateMapPref = (v: MapProvider) => {
    setMapPref(v);
    localStorage.setItem(MAP_KEY, v);
  };

  useEffect(() => {
    async function fetchSchedule() {
      try {
        const res = await fetch('/api/schedule');
        if (!res.ok) throw new Error('Failed to fetch schedule');
        const data = await res.json();
        setSchedule(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    fetchSchedule();
  }, []);

  const upcomingGames = schedule?.games.filter((g) => g.isUpcoming) || [];
  const nextGame = upcomingGames[0];

  return (
    <main>
      <header>
        <div className="copy">
          <a
            href={teamUrl}
            className="logo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 60 60" width="52" aria-hidden="true">
              <path
                fill="currentColor"
                d="M4 5L18 14 30 1 42 14 56 5 50 23H10Z"
              />
              <path fill="currentColor" d="M6 27H54A24 24 0 1 1 6 27Z" />
              <path
                fill="none"
                stroke="var(--background)"
                strokeWidth="4"
                d="M30 26V56M4 37H56M14 24Q26 38 15 49M46 24Q34 38 45 49"
              />
            </svg>
            <span>
              Malice at
              <br />
              the Palace
            </span>
          </a>
          <h1 aria-label="Rattle the rim.">
            {['Rattle', 'the rim.'].map((word, j) => (
              <span key={word} aria-hidden="true">
                {[...word].map((c, i) => (
                  <span
                    key={i}
                    style={{ animationDelay: (j * 6 + i) * 0.052 + 's' }}
                  >
                    {c === ' ' ? ' ' : c}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p>NY Urban Basketball · {seasonName}</p>
          <a href="#schedule" className="jump">
            <span>View schedule ↓</span>
          </a>
        </div>
        <Poster />
      </header>
      <section id="schedule">
        <div className="bar">
          <h2>Schedule</h2>
          <SettingsMenu
            calPref={calPref}
            mapPref={mapPref}
            onCalChange={updateCalPref}
            onMapChange={updateMapPref}
          />
        </div>
        <p className="kit">Jerseys · Reversible mesh tanks</p>
        {loading ? (
          <p>Loading games…</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : (
          schedule?.games.map((game) => (
            <GameRow
              key={game.date + game.opponent + game.time}
              game={game}
              isNext={game === nextGame}
              calPref={calPref}
              mapPref={mapPref}
            />
          ))
        )}
        <footer>
          Schedule, standings & waivers at{' '}
          <a href={teamUrl} target="_blank" rel="noopener noreferrer">
            NY Urban ↗
          </a>
        </footer>
      </section>
    </main>
  );
}
