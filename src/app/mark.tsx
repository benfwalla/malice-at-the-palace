export const royal = '#123b9e';
export const gold = '#ffc331';

export function Mark({ size = 52 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <circle cx="44" cy="60" r="38" fill={gold} />
      <path
        fill="none"
        stroke={royal}
        strokeWidth="6"
        d="M36 21L52 99M5 69L83 51M11 35Q48 54 19 91M64 26Q41 65 82 80"
      />
      <path
        fill={gold}
        stroke={royal}
        strokeWidth="4"
        d="M10 41L1 9 20 19 31 0 48 13 62 1 61 29Z"
      />
      <path
        fill="#ee3529"
        stroke={royal}
        strokeWidth="5"
        d="M67 30L98 44 81 70 62 61Z"
      />
      <path fill="#f2f2e5" d="M67 27L100 42 97 49 64 34Z" />
      <path
        fill={gold}
        d="M77 27Q61 5 76 7Q83 9 77 27M83 30Q90 8 97 16Q103 23 83 30"
      />
    </svg>
  );
}
