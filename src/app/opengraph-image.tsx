import { ImageResponse } from 'next/og';

export const alt = 'VantaFrame Creative Studio — AI Advertising & Video Production';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '60px 80px',
          background: 'linear-gradient(135deg, #050711 0%, #080D1C 50%, #0B1020 100%)',
          position: 'relative',
        }}
      >
        {/* Glow circles */}
        <div
          style={{
            position: 'absolute',
            left: '60px',
            top: '120px',
            width: '450px',
            height: '450px',
            borderRadius: '225px',
            background: 'radial-gradient(circle, rgba(139, 53, 255, 0.25) 0%, rgba(0, 0, 0, 0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '80px',
            top: '100px',
            width: '450px',
            height: '450px',
            borderRadius: '225px',
            background: 'radial-gradient(circle, rgba(18, 191, 255, 0.2) 0%, rgba(0, 0, 0, 0) 70%)',
          }}
        />

        {/* Left: Brand Icon Box */}
        <div
          style={{
            width: '260px',
            height: '260px',
            borderRadius: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#090D1C',
            border: '4px solid #8B35FF',
            boxShadow: '0 20px 50px rgba(139, 53, 255, 0.4)',
            marginRight: '60px',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: '180px',
              fontWeight: 900,
              fontFamily: 'sans-serif',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #C084FC 45%, #12BFFF 100%)',
              backgroundClip: 'text',
              color: 'transparent',
              transform: 'translateY(-6px)',
            }}
          >
            V
          </div>
        </div>

        {/* Right: Text Information */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: 'flex',
              padding: '6px 16px',
              borderRadius: '20px',
              border: '1.5px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#12BFFF',
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '2px',
              marginBottom: '16px',
            }}
          >
            NEXT-GEN CREATIVE AGENCY
          </div>

          {/* Heading */}
          <div
            style={{
              display: 'flex',
              fontSize: '56px',
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-1.5px',
              lineHeight: 1.1,
              marginBottom: '12px',
            }}
          >
            VantaFrame <span style={{ color: '#A855F7', marginLeft: '12px' }}>Studio</span>
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: '22px',
              fontWeight: 700,
              color: '#C084FC',
              marginBottom: '10px',
            }}
          >
            AI-Powered Advertising • Visual Content • Creative Growth
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontSize: '17px',
              color: '#AAB2C5',
              maxWidth: '650px',
              lineHeight: 1.4,
              marginBottom: '20px',
            }}
          >
            Commercial product ads, luxury real estate tours & creator authority edits.
          </div>

          {/* Domain */}
          <div
            style={{
              fontSize: '15px',
              fontWeight: 700,
              color: '#12BFFF',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            vantaframe.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
