import { ImageResponse } from 'next/og';
import { Mark } from './mark';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#193aaf',
        width: '100%',
        height: '100%',
      }}
    >
      <Mark size={160} />
    </div>,
    size,
  );
}
