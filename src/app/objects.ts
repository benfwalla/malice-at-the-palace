// Tiny paper cutouts on a 100-unit square. Shuffle within each tier.
const ink = '#151c39',
  cream = '#f2f2e5',
  red = '#e53025',
  gold = '#ffbe22',
  blue = '#9adeeb',
  orange = '#ff610c',
  green = '#48bf7b',
  pink = '#ff96bb',
  brown = '#a85935';
const p = (fill: string, d: string) => `<path fill="${fill}" d="${d}"/>`;
const c = (fill: string, x: number, y: number, r: number) =>
  `<circle fill="${fill}" cx="${x}" cy="${y}" r="${r}"/>`;
const box = (fill: string, x: number, y: number, w: number, h: number) =>
  p(fill, `M${x} ${y}h${w}v${h}h-${w}Z`);
const eyes = (y = 45) => c(ink, 37, y, 4) + c(ink, 63, y, 4);
const pair = (fill: string, y: number, r: number) =>
  c(fill, 31, y, r) + c(fill, 69, y, r);
const wheels =
  c(ink, 25, 78, 13) +
  c(ink, 75, 78, 13) +
  c(cream, 25, 78, 5) +
  c(cream, 75, 78, 5);
const windows =
  box(blue, 16, 35, 18, 20) +
  box(blue, 42, 35, 18, 20) +
  box(blue, 68, 35, 18, 20);
const crown = p(gold, 'M17 27L10 1 35 14 50 0 68 14 90 1 82 27Z');
const bands = box(red, 22, 63, 56, 6) + box(red, 22, 73, 56, 6);
const snacks = [
  [
    'broadcast headset',
    p(ink, 'M6 61V41C6 -8 94 -8 94 41V61H84V41C84 5 16 5 16 41V61Z') +
      box(cream, 3, 41, 22, 33) +
      box(cream, 75, 41, 22, 33) +
      p(ink, 'M88 64Q91 95 49 89V82Q84 86 80 64Z') +
      box(red, 36, 77, 26, 16),
  ],
  [
    'Palace ticket stub',
    p(cream, 'M4 18H96V40Q75 50 96 60V82H4V60Q25 50 4 40Z') +
      box(red, 4, 18, 92, 12) +
      box(ink, 67, 34, 4, 12) +
      box(ink, 67, 52, 4, 10) +
      box(ink, 67, 67, 4, 12) +
      c(orange, 41, 55, 19) +
      p(ink, 'M21 54H61V58H21ZM39 35H43V75H39Z'),
  ],
  [
    'tennis ball',
    c(green, 50, 50, 43) +
      p(
        cream,
        'M14 26Q62 54 23 83L17 77Q50 55 10 34M85 24Q42 52 80 81L87 72Q56 52 90 34',
      ),
  ],
  [
    'baseball',
    c(cream, 50, 50, 43) +
      p(
        red,
        'M15 23Q55 50 16 77L12 71Q42 50 11 30M85 23Q45 50 84 77L88 71Q58 50 89 30',
      ),
  ],
  [
    'football',
    p(brown, 'M5 92Q2 2 94 7Q95 95 5 92') +
      p(
        cream,
        'M30 64L65 29 71 35 35 70M30 49L52 70 56 65 35 44M45 34L66 55 72 50 50 29',
      ),
  ],
  [
    'high top',
    p(red, 'M12 12H49L63 50 93 63V81H9Z') +
      box(cream, 9, 78, 85, 10) +
      c(cream, 29, 49, 11) +
      p(gold, 'M46 40L63 33 68 40 50 48M51 51L69 44 73 51 55 59'),
  ],
  [
    'jersey',
    p(orange, 'M12 6H33Q50 35 67 6H86L80 41 91 95H9L19 40Z') +
      p(cream, 'M67 28H36V76H66V49H46V38H67ZM47 58H56V67H47Z'),
  ],
  [
    'whistle',
    p(blue, 'M6 19H98V42L57 69Z') +
      c(blue, 34, 57, 31) +
      c(ink, 34, 57, 16) +
      box(ink, 46, 19, 16, 12),
  ],
  [
    'water bottle',
    box(orange, 34, 4, 32, 17) +
      p(blue, 'M34 20H66L78 36V94H22V36Z') +
      box(cream, 22, 43, 56, 33) +
      p(red, 'M55 43L35 62H48L44 76 65 55H51Z'),
  ],
  [
    'foam finger',
    p(red, 'M23 92L6 49 19 40 30 54V7Q40 -3 48 7V40L84 44 92 59 76 93Z') +
      p(cream, 'M38 58L51 49H60V77H67V84H42V77H50V60L42 65Z'),
  ],
  [
    'stopwatch',
    box(gold, 38, 1, 24, 17) +
      c(red, 50, 55, 41) +
      c(cream, 50, 55, 33) +
      p(ink, 'M46 27H54V52L72 67 66 73 46 57Z'),
  ],
  [
    'trophy',
    p(gold, 'M8 15H92Q95 56 50 53Q6 57 8 15M16 23Q20 48 50 45Q80 48 84 23Z') +
      p(gold, 'M22 7H78Q78 58 56 63V81H44V63Q22 58 22 7') +
      box(brown, 23, 78, 54, 16) +
      c(cream, 50, 30, 10),
  ],
  [
    'donut',
    c(brown, 50, 53, 43) +
      c(pink, 50, 48, 41) +
      c(ink, 50, 49, 15) +
      p(
        cream,
        'M21 23L35 30 31 36 18 29M60 18H72V24H60M68 62L83 57 85 64 70 69M32 69L46 74 43 81 29 75',
      ),
  ],
  [
    'pizza slice',
    p(gold, 'M5 19Q50 1 96 20L48 96Z') +
      p(brown, 'M4 12Q50 -4 97 12L93 26Q50 11 7 26Z') +
      pair(red, 36, 10) +
      c(red, 50, 62, 9),
  ],
  [
    'burger',
    p(gold, 'M5 43Q10 -17 95 29V43ZM6 72H94Q94 94 75 94H25Q6 90 6 72') +
      box(green, 3, 43, 94, 9) +
      box(brown, 5, 54, 90, 18) +
      p(orange, 'M15 52H89L65 68Z') +
      pair(cream, 28, 3),
  ],
  [
    'fries',
    p(
      gold,
      'M15 52L4 9 17 6 28 46 27 2H40L45 43 50 5H63L61 40 72 8 84 13 75 48Z',
    ) +
      p(red, 'M5 31Q50 59 95 31L81 95H19Z') +
      c(gold, 50, 68, 15),
  ],
  [
    'ice cream',
    p(gold, 'M21 39H80L50 99Z') +
      pair(pink, 39, 19) +
      c(cream, 50, 24, 21) +
      c(red, 53, 7, 7),
  ],
  [
    'bagel',
    c(brown, 50, 53, 43) +
      c(cream, 50, 47, 43) +
      c(gold, 50, 43, 41) +
      c(ink, 50, 43, 13) +
      pair(brown, 21, 4) +
      pair(brown, 62, 4),
  ],
  [
    'apple',
    pair(red, 54, 30) +
      c(red, 50, 68, 24) +
      p(green, 'M48 32Q43 -3 86 7Q76 30 48 32'),
  ],
  [
    'watermelon',
    p(green, 'M2 23H98Q94 90 50 90Q5 87 2 23') +
      p(red, 'M11 23H89Q84 77 50 77Q15 75 11 23') +
      eyes(41) +
      c(ink, 50, 60, 4),
  ],
  [
    'pineapple',
    p(green, 'M44 46L13 4 44 23 54 0 61 22 91 6 64 46Z') +
      c(gold, 50, 62, 34) +
      p(
        orange,
        'M18 48L58 88 66 83 23 41M40 32L76 73 81 64 49 30M17 65L52 32 58 38 21 74M36 87L77 44 82 52 45 94',
      ),
  ],
  [
    'cupcake',
    p(orange, 'M10 45H90L78 93H22Z') +
      pair(cream, 42, 23) +
      c(pink, 50, 29, 21) +
      c(red, 50, 9, 8),
  ],
];
const head = (fill: string) => c(fill, 50, 52, 41);
const beak = p(orange, 'M34 57H66L50 75Z');
const snout = (color: string) =>
  c(color, 50, 65, 18) + c(ink, 43, 65, 3) + c(ink, 57, 65, 3);
const ears = (color: string) => p(color, 'M9 46L6 5 44 25M57 23L95 5 90 47');
const animals = [
  [
    'monkey',
    c(brown, 13, 50, 13) +
      c(brown, 87, 50, 13) +
      head(brown) +
      pair(gold, 44, 20) +
      snout(gold) +
      eyes(),
  ],
  ['pig', ears(red) + head(pink) + eyes() + snout(red)],
  [
    'cat',
    ears(orange) +
      head(orange) +
      eyes() +
      p(pink, 'M39 57H61L50 67Z') +
      p(ink, 'M0 61L32 57V62L0 67M68 57L99 60V66L68 62'),
  ],
  ['owl', ears(brown) + head(brown) + pair(cream, 44, 19) + eyes() + beak],
  [
    'panda',
    pair(ink, 18, 17) +
      head(cream) +
      pair(ink, 45, 14) +
      pair(cream, 45, 4) +
      c(ink, 50, 65, 7),
  ],
  ['bear', pair(brown, 17, 17) + head(brown) + eyes() + snout(cream)],
  [
    'frog',
    head(green) +
      pair(green, 26, 23) +
      pair(cream, 26, 15) +
      pair(ink, 26, 7) +
      p(ink, 'M19 59Q50 87 81 59Q50 99 19 59'),
  ],
  [
    'bunny',
    c(cream, 50, 63, 34) +
      p(cream, 'M26 53Q-3 -25 37 11L45 46M58 43Q57 -10 83 5L74 53') +
      eyes(57) +
      c(pink, 50, 69, 6),
  ],
  [
    'penguin',
    head(ink) + pair(cream, 45, 20) + c(cream, 50, 64, 23) + eyes() + beak,
  ],
  [
    'chicken',
    pair(red, 18, 13) + c(red, 50, 12, 12) + head(cream) + eyes() + beak,
  ],
  [
    'tiger',
    ears(orange) +
      head(orange) +
      eyes() +
      snout(cream) +
      p(
        ink,
        'M30 16L41 33 42 11M58 11L59 33 70 16M10 50L29 58 11 63M90 50L72 58 90 63',
      ),
  ],
  [
    'alien',
    p(green, 'M50 98Q-35 25 35 6Q123 -4 78 69Z') +
      p(ink, 'M17 32Q43 32 44 61Q21 61 17 32M83 32Q57 32 56 61Q79 61 83 32'),
  ],
  [
    'octopus',
    c(pink, 50, 39, 35) +
      eyes(35) +
      p(
        pink,
        'M23 52L1 88 17 92 36 64 29 96 44 96 51 67 60 96 73 96 65 64 84 91 99 85 77 52Z',
      ),
  ],
  [
    'goldfish',
    p(orange, 'M38 54L1 18V85Z') +
      c(orange, 60, 50, 35) +
      c(cream, 73, 42, 11) +
      c(ink, 75, 41, 6) +
      p(red, 'M28 40L35 4 64 19Z'),
  ],
  [
    'turtle',
    c(green, 50, 14, 14) +
      pair(green, 35, 21) +
      pair(green, 77, 18) +
      head(brown) +
      c(green, 50, 52, 29) +
      p(brown, 'M32 31L67 75 72 67 41 28M28 63L56 24 62 32 34 73'),
  ],
  [
    'bee',
    pair(cream, 28, 23) +
      c(gold, 50, 60, 33) +
      box(ink, 18, 54, 64, 10) +
      box(ink, 23, 74, 54, 8) +
      eyes(43),
  ],
  [
    'lion',
    head(orange) +
      pair(gold, 28, 16) +
      c(gold, 50, 51, 29) +
      eyes() +
      snout(cream),
  ],
  ['koala', pair(blue, 28, 27) + head(blue) + eyes() + c(ink, 50, 60, 10)],
  [
    'vampire',
    head(cream) +
      p(ink, 'M8 32Q50 -25 92 32L70 22 50 39 30 22Z') +
      eyes(48) +
      p(red, 'M23 60H77L68 83 59 66H41L32 83Z'),
  ],
  [
    'king of the ducks',
    head(gold) + eyes() + p(orange, 'M15 54H85L69 72H29Z') + crown,
  ],
];
const stripe = box(red, 20, 33, 60, 10);
const machines = [
  [
    'folding chair',
    p(blue, 'M11 4H20L35 47 82 95H69L28 53ZM77 42L87 45 23 98H10Z') +
      p(red, 'M6 5H57L65 31H14ZM23 42H90V55H26Z') +
      box(cream, 17, 11, 34, 4) +
      c(ink, 48, 69, 4),
  ],
  [
    '45.9 game clock',
    box(cream, 1, 19, 98, 62) +
      box(ink, 5, 23, 90, 54) +
      p(
        gold,
        'M11 32H17V48H25V32H31V68H25V54H11ZM36 32H56V38H42V47H56V68H36V62H50V53H36ZM69 32H89V68H69V62H83V54H69ZM75 38V48H83V38Z',
      ) +
      box(red, 60, 62, 6, 6),
  ],
  [
    'flying cup',
    p(cream, 'M12 15H88L74 95H26Z') +
      box(red, 6, 8, 88, 12) +
      p(red, 'M17 39H83L78 69H22Z') +
      c(gold, 50, 54, 12),
  ],
  [
    'taxi',
    box(gold, 4, 48, 92, 30) +
      box(gold, 18, 22, 64, 40) +
      box(ink, 39, 13, 22, 10) +
      box(blue, 25, 29, 22, 22) +
      box(blue, 55, 29, 21, 22) +
      wheels,
  ],
  ['school bus', box(gold, 5, 21, 90, 58) + windows + wheels],
  [
    'ambulance',
    box(cream, 6, 22, 89, 56) +
      box(red, 41, 9, 18, 13) +
      box(red, 24, 44, 34, 11) +
      box(red, 35, 33, 12, 34) +
      box(blue, 67, 30, 21, 25) +
      wheels,
  ],
  [
    'subway train',
    box(cream, 8, 8, 84, 79) +
      windows +
      c(red, 50, 21, 11) +
      pair(gold, 68, 8) +
      box(ink, 16, 86, 68, 7),
  ],
  [
    'washing machine',
    box(cream, 12, 5, 76, 90) +
      c(ink, 50, 56, 29) +
      c(blue, 50, 56, 21) +
      box(red, 20, 12, 24, 9) +
      c(ink, 74, 17, 5),
  ],
  [
    'boombox',
    p(ink, 'M26 39V6H75V39H66V15H35V39Z') +
      box(red, 3, 26, 94, 59) +
      pair(ink, 58, 19) +
      pair(blue, 58, 10) +
      box(cream, 35, 30, 30, 5),
  ],
  [
    'grand piano',
    p(ink, 'M6 65V26Q10 -5 41 8Q49 26 77 17Q98 18 94 64Z') +
      box(cream, 6, 50, 88, 28) +
      [16, 28, 50, 62, 74].map((x) => box(ink, x, 50, 7, 17)).join('') +
      box(ink, 10, 78, 9, 18) +
      box(ink, 81, 78, 9, 18),
  ],
  [
    'toaster',
    box(brown, 23, 5, 55, 44) +
      box(gold, 29, 12, 43, 34) +
      box(red, 8, 33, 80, 55) +
      box(ink, 70, 44, 7, 31) +
      box(cream, 63, 47, 22, 10),
  ],
  [
    'traffic light',
    box(ink, 26, 1, 48, 98) +
      c(red, 50, 19, 13) +
      c(gold, 50, 50, 13) +
      c(green, 50, 81, 13),
  ],
  [
    'robot',
    box(cream, 47, 8, 6, 26) +
      c(red, 50, 9, 8) +
      box(blue, 7, 23, 86, 64) +
      eyes() +
      bands,
  ],
  [
    'rocket ship',
    p(red, 'M6 86L15 56 50 32 86 56 95 86 50 71Z') +
      p(gold, 'M31 66L51 100 69 66Z') +
      p(cream, 'M28 75Q15 25 50 1Q85 25 72 75Z') +
      c(ink, 50, 40, 15) +
      c(blue, 50, 40, 10),
  ],
  [
    'flying saucer',
    c(blue, 50, 42, 32) +
      c(green, 50, 41, 18) +
      eyes(40) +
      p(cream, 'M0 56L25 45H75L100 56 80 74H20Z') +
      pair(red, 59, 6) +
      c(gold, 50, 59, 6),
  ],
  [
    'haunted house',
    box(brown, 17, 38, 66, 58) +
      p(red, 'M0 42L50 0 99 42Z') +
      pair(gold, 55, 10) +
      box(ink, 42, 70, 18, 26),
  ],
  [
    'castle',
    box(cream, 9, 33, 82, 61) +
      stripe +
      box(cream, 8, 18, 20, 23) +
      box(cream, 72, 18, 20, 23) +
      p(red, 'M1 21L17 0 35 21M65 21L82 0 99 21') +
      c(ink, 50, 74, 14) +
      box(ink, 36, 74, 28, 20),
  ],
  [
    'volcano',
    p(brown, 'M1 93L34 32H67L99 93Z') +
      p(orange, 'M19 54L35 30H66L83 60 61 47 53 70 42 45Z') +
      pair(red, 17, 8) +
      c(gold, 52, 8, 7),
  ],
  [
    'planet Saturn',
    head(gold) +
      p(orange, 'M4 58L94 23 97 40 7 75Z') +
      p(cream, 'M7 49Q-10 93 92 20Q133 39 15 84Q-9 81 7 49'),
  ],
  [
    'entire Earth',
    head(blue) +
      p(
        green,
        'M11 38L29 16 58 17 54 38 31 47 49 63 37 85 22 68M76 24L92 55 71 78 54 53Z',
      ),
  ],
  [
    'angry sun',
    p(
      gold,
      'M0 54L23 37 12 7 40 19 55 0 65 23 95 8 79 41 100 57 74 65 83 97 51 80 21 99 26 71Z',
    ) +
      c(orange, 50, 52, 32) +
      eyes(47) +
      p(ink, 'M23 31L46 40V46L23 37M77 31L54 40V46L77 37M33 73Q50 48 67 73Z'),
  ],
  [
    'crowned black hole',
    head(ink) +
      c(orange, 50, 55, 35) +
      c(ink, 50, 55, 29) +
      c(cream, 50, 55, 18) +
      c(ink, 50, 55, 14) +
      crown,
  ],
];

export const OPENING_BASKETBALLS = 2;

export function shuffleObjects() {
  const shuffled = [snacks, animals, machines].flatMap((tier) => {
    const deck = [...tier];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  });
  const cupIndex = 45 - OPENING_BASKETBALLS - 1;
  const cup = shuffled.findIndex(([name]) => name === 'flying cup');
  [shuffled[cupIndex], shuffled[cup]] = [shuffled[cup], shuffled[cupIndex]];
  return shuffled;
}
