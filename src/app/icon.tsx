import { ImageResponse } from 'next/og';

export const size = {
  width: 512,
  height: 512,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #050711 0%, #0B1020 100%)',
          borderRadius: '120px',
          border: '10px solid #8B35FF',
          position: 'relative',
        }}
      >
        {/* Glow ambient circle */}
        <div
          style={{
            position: 'absolute',
            width: '260px',
            height: '260px',
            borderRadius: '130px',
            background: 'radial-gradient(circle, rgba(139, 53, 255, 0.4) 0%, rgba(18, 191, 255, 0) 70%)',
          }}
        />
        {/* V Emblem text */}
        <div
          style={{
            fontSize: '280px',
            fontWeight: 900,
            fontFamily: 'sans-serif',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #C084FC 45%, #12BFFF 100%)',
            backgroundClip: 'text',
            color: 'transparent',
            letterSpacing: '-10px',
            transform: 'translateY(-10px)',
          }}
        >
          V
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

