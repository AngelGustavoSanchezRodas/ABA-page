import { ImageResponse } from 'next/og';

export const alt = 'Triple A Estudio — Software a Medida, Sistemas en Google Sheets y Plantillas';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFBF7',
          padding: '64px 72px',
          border: '1px solid #F5E6DC',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '14px',
              backgroundColor: '#FFF4EC',
              border: '1px solid #FED7AA',
              padding: '10px 18px',
              fontSize: 28,
              fontWeight: 900,
              color: '#E11D48',
              letterSpacing: '-1px',
            }}
          >
            AAA
          </div>
          <span
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: '#1C1917',
            }}
          >
            Triple A Estudio
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '3px',
              color: '#E11D48',
            }}
          >
            Software · Sistemas en Google Sheets · Plantillas
          </span>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.1,
              color: '#1C1917',
              maxWidth: '960px',
            }}
          >
            Herramientas prácticas que ordenan la operación de tu negocio.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E7E5E4',
            paddingTop: '24px',
            fontSize: 22,
            color: '#57534E',
          }}
        >
          <span>Guatemala · Atención directa</span>
          <span style={{ fontWeight: 700, color: '#E11D48' }}>
            +502 5846 3811
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
