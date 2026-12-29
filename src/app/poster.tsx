import { OPENING_BASKETBALLS, shuffleObjects } from './objects';
import { useEffect, useRef, useState } from 'react';

const ink = '#151C39',
  paper = '#F2F2E5',
  gold = '#FFBE22',
  orange = '#FF610C',
  red = '#E53025',
  sky = '#9ADEEB';
const path = (d: string, fill: string) => `<path fill="${fill}" d="${d}"/>`;
const line = (d: string, color: string, w: number) =>
  `<path fill="none" stroke="${color}" stroke-width="${w}" d="${d}"/>`;
const repeat = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join('');
const rough = (drawing: string, scale = 8) =>
  `<g filter="url(#r${scale})">${drawing}</g>`;
const cut = (art: string, backing: string, dx = 10, dy = 12) =>
  `<g transform="translate(${dx} ${dy})">${backing}</g>${art}`;
const board = (color: string) =>
  path('M536 93L880 -49 880 413 555 493Z', color);
const boardArt = rough(
  cut(board(sky), board(ink), -13, 13) +
    line('M860 -10L567 112 584 454 869 379', paper, 23) +
    line('M639 418L628 234 826 164', red, 24) +
    repeat(18, (i) =>
      line(`M${550 + i * 16} ${113 - i * 6.6}l3 ${12 + (i % 3) * 5}`, ink, 5),
    ) +
    path('M519 409L709 356 711 405 533 468Z', ink) +
    path('M539 408L701 368 700 391 535 436Z', red),
  13,
);

const ball =
  'M151 269C138 145 234 45 356 47C488 43 585 144 580 265C579 390 480 477 363 477C243 480 155 395 151 269Z';
const seams =
  'M160 200Q341 344 565 314 M287 60Q434 209 389 476 M190 132C438 145 262 370 214 412 M500 92C330 170 504 377 527 405';
const leather = repeat(14, (j) =>
  repeat(8 + j * 3, (i) => {
    const t = (i * 2 * Math.PI) / (8 + j * 3) + j * 1.73,
      r = 16 + j * 14;
    const x = 365 + r * Math.cos(t),
      y = 262 + r * Math.sin(t);
    return `<path transform="translate(${x} ${y}) rotate(${(t * 180) / Math.PI})" fill="${[red, gold, red, ink, orange][(j * 7 + i * 13) % 5]}" d="M0 0l4 -2 1 ${6 + (i % 8)} -5 1Z"/>`;
  }),
);
const ballArt =
  rough(
    cut(path(ball, orange), path(ball, ink), -10, 13) +
      path('M186 380Q478 554 568 191C629 429 326 595 186 380', red),
    13,
  ) +
  rough(leather, 6) +
  rough(line(seams, ink, 15) + line('M203 161Q272 47 406 69', gold, 12)) +
  repeat(
    7,
    (i) =>
      `<circle cx="${240 + i * 10}" cy="${192 - i * 4}" r="3" fill="${ink}"/>`,
  );

// Join alternating rows of knots, tapering below the rim.
function knot(row: number, i: number) {
  const offset = i - 4.5 + (row % 2) * 0.5;
  const width = [55, 49, 41, 34, 32, 33, 36, 40][row];
  return [
    368 + offset * width - row * 3,
    448 + row * 57 - offset * 7 - offset * offset * 1.1,
  ].join(' ');
}
const net = (color: string, w: number) =>
  repeat(7, (row) =>
    repeat(row % 2 ? 9 : 10, (i) => {
      const from = knot(row, i);
      return [-1, 0]
        .map((d) => {
          const to = i + (row % 2) + d;
          if (to < 0 || to > 8 + (row % 2)) return '';
          return line(`M${from} L${knot(row + 1, to)}`, color, w);
        })
        .join('');
    }),
  );
const strings =
  rough(cut(net(paper, 13), net(ink, 14), 8, 6)) +
  rough(
    repeat(10, (i) =>
      line(`M${119 + i * 55} ${453 - i * 7}l7 ${24 + (i % 4) * 6}`, sky, 8),
    ),
    6,
  );
const rim = 'M91 421Q330 458 644 355L649 403Q391 504 94 467Z';
const iron =
  rough(
    cut(path(rim, red), path(rim, ink), -6, 13) +
      line('M96 430Q344 467 644 364', orange, 13),
  ) +
  rough(
    repeat(26, (i) =>
      line(
        `M${109 + i * 20} ${441 + i * 2.3 - i * i * 0.19}l3 ${8 + (i % 3) * 4}`,
        i % 3 ? ink : gold,
        5,
      ),
    ),
    6,
  );
const flash = [
  'M132 364L26 305 43 352 1 361 132 391 73 355Z',
  'M149 150L60 46 49 95 11 75 122 191 103 130Z',
  'M623 485L743 447 721 492 806 514 681 533 701 492Z',
];
const layers = [
  boardArt,
  strings,
  ballArt,
  iron,
  ...flash.map((d) => rough(cut(path(d, gold), path(d, red), 8, 10))),
];
const filters = [6, 8, 13]
  .map(
    (s) =>
      `<filter id="r${s}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="${s}" xChannelSelector="R" yChannelSelector="G"/></filter>`,
  )
  .join('');

function Piece({ art }: { art: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const size = Math.min(
      1440,
      Math.max(800, Math.ceil(canvas.clientWidth * window.devicePixelRatio)),
    );
    canvas.width = canvas.height = size;
    const image = new Image();
    image.onload = () => {
      canvas.getContext('2d')?.drawImage(image, 0, 0);
      canvas.classList.add('printed');
    };
    image.src =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 800 800"><defs>${filters}</defs>${art}</svg>`,
      );
    return () => {
      image.onload = null;
    };
  }, [art]);
  return <canvas ref={ref} width="800" height="800" />;
}

export function Poster() {
  const scene = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pending = useRef(false);
  const deck = useRef<string[][]>([]);
  const shots = useRef(0);
  const [name, setName] = useState('basketball');

  async function shoot() {
    if (busy.current) {
      pending.current = true;
      return;
    }
    const frame = scene.current;
    if (!frame) return;
    const [, net, ball, rim] = Array.from(frame.querySelectorAll('canvas'));
    if (!ball.classList.contains('printed')) return;
    busy.current = true;
    try {
      do {
        pending.current = false;
        const reduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        // Start decoding during the shot. Swap the canvas only while offscreen.
        const outgoing =
          !reduced &&
          ball.animate(
            [
              {
                transform: getComputedStyle(ball).transform,
                easing: 'ease-in',
              },
              {
                transform: 'translate(-2%,36%) scale(.88) rotate(24deg)',
                offset: 0.56,
              },
              { transform: 'translate(-4%,108%) rotate(58deg)' },
            ],
            { duration: 440, fill: 'forwards' },
          );
        if (!reduced) {
          net.animate(
            [
              { transform: 'none' },
              { transform: 'scale(1.14,1.16) skewX(-4deg)', offset: 0.44 },
              { transform: 'scale(.96,.9) skewX(6deg)', offset: 0.69 },
              { transform: 'none' },
            ],
            { duration: 660, easing: 'ease-in-out' },
          );
          rim.animate(
            [
              { transform: 'none' },
              { transform: 'translateY(2%) rotate(-2deg)' },
              { transform: 'none' },
            ],
            320,
          );
        }
        shots.current++;
        if (shots.current >= OPENING_BASKETBALLS && !deck.current.length)
          deck.current = shuffleObjects();
        const next = deck.current.shift();
        const image = new Image();
        if (next) {
          const art = `<g transform="translate(155 48) scale(4.15)">${next[1]}</g>`;
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 800 800"><defs>${filters}</defs>${rough(cut(art, art.replace(/fill="#[a-f0-9]+"/gi, 'fill="#151c39"'), -10, 12), 8)}</svg>`;
          image.src =
            'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        }
        const flight =
          outgoing ||
          ball.animate(
            [{ visibility: 'hidden' }, { visibility: 'hidden' }],
            140,
          );
        await Promise.all([flight.finished, next && image.decode()]);
        if (!frame.isConnected) break;
        if (next) {
          const ctx = ball.getContext('2d')!;
          ctx.clearRect(0, 0, ball.width, ball.height);
          ctx.drawImage(image, 0, 0, ball.width, ball.height);
          setName(next[0]);
        }
        flight.cancel();
        if (!reduced)
          await ball.animate(
            [
              {
                transform: 'translateY(-65%) rotate(-46deg)',
                easing: 'ease-out',
              },
              { transform: 'translateY(2%) rotate(2deg)', offset: 0.8 },
              { transform: 'none' },
            ],
            380,
          ).finished;
      } while (pending.current && frame.isConnected);
    } finally {
      busy.current = false;
    }
  }
  return (
    <div
      className="poster"

      onPointerMove={(e) => {
        const frame = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          '--lean',
          ((e.clientX - frame.left) / frame.width - 0.5) * 4 + 'deg',
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty('--lean')}
    >
      <div className="print" ref={scene}>
        {layers.map((art, i) => (
          <Piece art={art} key={i} />
        ))}
        <button
          type="button"
          aria-label={`Shoot the ${name}`}
          className="shoot"
          onClick={shoot}
        />
      </div>
    </div>
  );
}
