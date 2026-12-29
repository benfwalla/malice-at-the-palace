export function Mark({ size = 52 }: { size?: number }) {
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true">
      <path fill="#ffbe22" d="M4 5L18 14 30 1 42 14 56 5 50 23H10Z" />
      <path fill="#ffbe22" d="M6 27H54A24 24 0 1 1 6 27Z" />
      <path
        fill="none"
        stroke="#193aaf"
        strokeWidth="4"
        d="M30 26V56M4 37H56M14 24Q26 38 15 49M46 24Q34 38 45 49"
      />
    </svg>
  );
}
