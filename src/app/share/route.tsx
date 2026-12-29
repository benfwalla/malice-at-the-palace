import { ImageResponse } from 'next/og';
import { Mark, royal, gold } from '../mark';
import { preview } from '../preview';
import { seasonName } from '../season';

export const dynamic = 'force-dynamic';
export function GET() {
  const { game, when } = preview();
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        background: royal,
        color: '#f2f2e5',
        letterSpacing: -1,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          fontSize: 68,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        <Mark size={112} />
        <span style={{ marginLeft: 22 }}>Malice at the Palace</span>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginTop: 54,
          fontSize: 41,
        }}
      >
        <span style={{ color: gold, marginRight: 16 }}>
          {game ? 'Next game:' : seasonName}
        </span>
        <span>{when || 'NY Urban Basketball'}</span>
      </div>
      {game && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontWeight: 700,
              fontSize: game.location.length > 32 ? 46 : 62,
              letterSpacing: -2,
              marginTop: 15,
            }}
          >
            {game.location}
          </span>
          <span style={{ fontSize: 36, marginTop: 8 }}>
            {game.locationAddress}
          </span>
          <span style={{ fontSize: 34, color: '#9adeeb', marginTop: 28 }}>
            vs. {game.opponent}
          </span>
        </div>
      )}
    </div>,
    {
      width: 1200,
      height: 630,
      headers: { 'Cache-Control': 'public, max-age=300' },
    },
  );
}
