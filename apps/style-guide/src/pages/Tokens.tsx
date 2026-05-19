const SPACING = [
  { token: '--wi-space-1',  rem: '0.25rem', px: 4 },
  { token: '--wi-space-2',  rem: '0.5rem',  px: 8 },
  { token: '--wi-space-3',  rem: '0.75rem', px: 12 },
  { token: '--wi-space-4',  rem: '1rem',    px: 16 },
  { token: '--wi-space-5',  rem: '1.25rem', px: 20 },
  { token: '--wi-space-6',  rem: '1.5rem',  px: 24 },
  { token: '--wi-space-8',  rem: '2rem',    px: 32 },
  { token: '--wi-space-10', rem: '2.5rem',  px: 40 },
  { token: '--wi-space-12', rem: '3rem',    px: 48 },
  { token: '--wi-space-16', rem: '4rem',    px: 64 },
  { token: '--wi-space-20', rem: '5rem',    px: 80 },
]

const FONT_SIZES = [
  { token: '--wi-font-size-2xs', rem: '0.6875rem' },
  { token: '--wi-font-size-xs',  rem: '0.75rem'   },
  { token: '--wi-font-size-sm',  rem: '0.875rem'  },
  { token: '--wi-font-size-md',  rem: '1rem'      },
  { token: '--wi-font-size-lg',  rem: '1.125rem'  },
  { token: '--wi-font-size-xl',  rem: '1.25rem'   },
  { token: '--wi-font-size-2xl', rem: '1.5rem'    },
  { token: '--wi-font-size-3xl', rem: '1.875rem'  },
]

const FONT_WEIGHTS = [
  { token: '--wi-weight-regular',  value: '400' },
  { token: '--wi-weight-medium',   value: '500' },
  { token: '--wi-weight-semibold', value: '600' },
  { token: '--wi-weight-bold',     value: '700' },
]

const RADII = [
  { token: '--wi-radius-sm', rem: '0.375rem' },
  { token: '--wi-radius-md', rem: '0.5rem'   },
  { token: '--wi-radius-lg', rem: '0.625rem' },
  { token: '--wi-radius-xl', rem: '0.75rem'  },
]

const SHADOWS = [
  { token: '--wi-shadow-panel',  label: 'Panel'  },
  { token: '--wi-shadow-raised', label: 'Raised' },
]

const COLORS_SEMANTIC = [
  { token: '--wi-brand',   label: 'Brand'   },
  { token: '--wi-success', label: 'Success' },
  { token: '--wi-warning', label: 'Warning' },
  { token: '--wi-danger',  label: 'Danger'  },
  { token: '--wi-info',    label: 'Info'    },
]

const COLORS_PRIMARY = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
const COLORS_NEUTRAL = [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900]

const DURATIONS = [
  { token: '--wi-duration-fast', value: '120ms' },
  { token: '--wi-duration-base', value: '180ms' },
  { token: '--wi-duration-slow', value: '280ms' },
]

const EASINGS = [
  { token: '--wi-ease-standard',   value: 'cubic-bezier(0.2, 0, 0, 1)'    },
  { token: '--wi-ease-emphasized', value: 'cubic-bezier(0.22, 1, 0.36, 1)' },
]

export default function Tokens() {
  return (
    <>
      <div className="page-header">
        <h1>Tokens</h1>
        <p>Designentscheidungen als CSS-Variablen – Abstände, Typografie, Farben und mehr.</p>
      </div>

      <section className="section">
        <h2 className="section-title">Spacing</h2>
        <div className="card">
          <div className="token-scale">
            {SPACING.map(({ token, rem, px }) => (
              <div className="token-scale-row" key={token}>
                <code className="token-name">{token}</code>
                <span className="token-val">{rem} · {px}px</span>
                <div className="token-bar-track">
                  <div className="token-bar" style={{ width: px * 3 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Typografie</h2>
        <div className="card">
          <p className="token-sub-label">Schriftgrößen</p>
          <div className="token-scale">
            {FONT_SIZES.map(({ token, rem }) => (
              <div className="token-scale-row" key={token}>
                <code className="token-name">{token}</code>
                <span className="token-val">{rem}</span>
                <span style={{ fontSize: `var(${token})`, lineHeight: 1.2 }}>
                  Schriftgröße · The quick brown fox
                </span>
              </div>
            ))}
          </div>
          <p className="token-sub-label" style={{ marginTop: 'var(--wi-space-6)' }}>Schriftgewichte</p>
          <div className="token-scale">
            {FONT_WEIGHTS.map(({ token, value }) => (
              <div className="token-scale-row" key={token}>
                <code className="token-name">{token}</code>
                <span className="token-val">{value}</span>
                <span style={{ fontWeight: `var(${token})` }}>
                  winnimal-ui Design System
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Farben</h2>
        <div className="card">
          <p className="token-sub-label">Semantisch</p>
          <div className="token-swatch-row">
            {COLORS_SEMANTIC.map(({ token, label }) => (
              <div className="token-swatch-item" key={token}>
                <div className="token-swatch" style={{ background: `rgb(var(${token}))` }} />
                <code>{token}</code>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <p className="token-sub-label" style={{ marginTop: 'var(--wi-space-6)' }}>Primary</p>
          <div className="token-swatch-row">
            {COLORS_PRIMARY.map(step => (
              <div className="token-swatch-item" key={step}>
                <div className="token-swatch" style={{ background: `rgb(var(--wi-primary-${step}))` }} />
                <code>--wi-primary-{step}</code>
                <span>{step}</span>
              </div>
            ))}
          </div>

          <p className="token-sub-label" style={{ marginTop: 'var(--wi-space-6)' }}>Neutral</p>
          <div className="token-swatch-row">
            {COLORS_NEUTRAL.map(step => (
              <div className="token-swatch-item" key={step}>
                <div className="token-swatch" style={{ background: `rgb(var(--wi-neutral-${step}))` }} />
                <code>--wi-neutral-{step}</code>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Border Radii</h2>
        <div className="card">
          <div className="token-radii-row">
            {RADII.map(({ token, rem }) => (
              <div className="token-radii-item" key={token}>
                <div className="token-radii-box" style={{ borderRadius: `var(${token})` }} />
                <code>{token}</code>
                <span>{rem}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Schatten</h2>
        <div className="token-shadow-row">
          {SHADOWS.map(({ token, label }) => (
            <div className="token-shadow-item" key={token}>
              <div className="token-shadow-box" style={{ boxShadow: `var(${token})` }} />
              <code>{token}</code>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Motion</h2>
        <div className="card">
          <p className="token-sub-label">Durations</p>
          <div className="token-scale">
            {DURATIONS.map(({ token, value }) => (
              <div className="token-scale-row" key={token}>
                <code className="token-name">{token}</code>
                <span className="token-val">{value}</span>
                <div className="token-duration-demo" style={{ animationDuration: value }} />
              </div>
            ))}
          </div>
          <p className="token-sub-label" style={{ marginTop: 'var(--wi-space-6)' }}>Easings</p>
          <div className="token-scale">
            {EASINGS.map(({ token, value }) => (
              <div className="token-scale-row token-scale-row--2col" key={token}>
                <code className="token-name">{token}</code>
                <code className="token-val token-val--mono">{value}</code>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
