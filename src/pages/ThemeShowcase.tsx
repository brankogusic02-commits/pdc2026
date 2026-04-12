import { useState } from 'react';
import { Phone, Mail, MapPin, ChevronRight, Shield, Clock, Award, ArrowRight, CheckCircle2, Ruler, Drill, Construction, Star, X } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  THEME DEFINITIONS                                                  */
/* ------------------------------------------------------------------ */

const themes = {
  industrial: {
    name: 'INDUSTRIAL DARK',
    subtitle: 'Tamna, moćna, agresivna',
    description: 'Kao stroj koji reže beton. Tamni tonovi s narancastim akcentima evociraju atmosferu gradilišta nocu. Bebas Neue naslovi daju industrijski karakter.',
    fonts: {
      heading: "'Bebas Neue', sans-serif",
      body: "'Source Sans 3', sans-serif",
      importUrl: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Source+Sans+3:wght@300;400;500;600;700&display=swap"
    },
    colors: {
      bg: '#0F172A',
      bgAlt: '#1E293B',
      bgCard: '#1E293B',
      primary: '#F97316',
      primaryHover: '#FB923C',
      secondary: '#64748B',
      text: '#F8FAFC',
      textMuted: '#94A3B8',
      border: '#334155',
      accent: '#F97316',
      ctaBg: '#F97316',
      ctaText: '#0F172A',
      heroGradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
      cardShadow: '0 4px 24px rgba(249, 115, 22, 0.15)',
      glowShadow: '0 0 40px rgba(249, 115, 22, 0.2)',
    }
  },
  premium: {
    name: 'PREMIUM PRECISION',
    subtitle: 'Elegantna, premium, autoritativna',
    description: 'Elitni kirurg betona. Topla bijela podloga, zlatni akcenti i geometrijski Outfit font komuniciraju preciznost i premium kvalitetu usluge.',
    fonts: {
      heading: "'Outfit', sans-serif",
      body: "'Work Sans', sans-serif",
      importUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Work+Sans:wght@300;400;500;600;700&display=swap"
    },
    colors: {
      bg: '#FAFAF9',
      bgAlt: '#FFFFFF',
      bgCard: '#FFFFFF',
      primary: '#CA8A04',
      primaryHover: '#A16207',
      secondary: '#1C1917',
      text: '#0C0A09',
      textMuted: '#57534E',
      border: '#E7E5E4',
      accent: '#CA8A04',
      ctaBg: '#1C1917',
      ctaText: '#FAFAF9',
      heroGradient: 'linear-gradient(135deg, #FAFAF9 0%, #F5F5F4 50%, #FAFAF9 100%)',
      cardShadow: '0 4px 24px rgba(28, 25, 23, 0.06)',
      glowShadow: '0 0 40px rgba(202, 138, 4, 0.1)',
    }
  },
  blueprint: {
    name: 'BLUEPRINT AUTHORITY',
    subtitle: 'Tehnicka, pouzdana, B2B',
    description: 'Nacrt za ozbiljan projekt. Navy i plavi tonovi grade povjerenje, grid uzorak u pozadini evocira tehnicke nacrte, a orange CTA privlaci akciju.',
    fonts: {
      heading: "'Space Grotesk', sans-serif",
      body: "'DM Sans', sans-serif",
      importUrl: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;700&display=swap"
    },
    colors: {
      bg: '#F8FAFC',
      bgAlt: '#F1F5F9',
      bgCard: '#FFFFFF',
      primary: '#0F172A',
      primaryHover: '#1E293B',
      secondary: '#0369A1',
      text: '#0F172A',
      textMuted: '#475569',
      border: '#CBD5E1',
      accent: '#0369A1',
      ctaBg: '#F97316',
      ctaText: '#FFFFFF',
      heroGradient: 'linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0F172A 100%)',
      cardShadow: '0 4px 24px rgba(15, 23, 42, 0.08)',
      glowShadow: '0 0 40px rgba(3, 105, 161, 0.1)',
    }
  }
} as const;

type ThemeKey = keyof typeof themes;

/* ------------------------------------------------------------------ */
/*  MINI WEBSITE RENDER                                                */
/* ------------------------------------------------------------------ */

function MiniSite({ themeKey }: { themeKey: ThemeKey }) {
  const t = themes[themeKey];
  const c = t.colors;
  const isLight = themeKey !== 'industrial';
  const isBlueprint = themeKey === 'blueprint';

  return (
    <div
      style={{
        fontFamily: t.fonts.body,
        background: c.bg,
        color: c.text,
        overflow: 'hidden',
        borderRadius: '16px',
        border: `1px solid ${c.border}`,
        boxShadow: c.cardShadow,
      }}
    >
      {/* NAV */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 24px',
          borderBottom: `1px solid ${c.border}`,
          background: isLight ? 'rgba(255,255,255,0.8)' : 'rgba(15,23,42,0.9)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div style={{ fontFamily: t.fonts.heading, fontSize: '24px', fontWeight: 700, letterSpacing: themeKey === 'industrial' ? '3px' : '0.5px', color: c.primary }}>
          PDC
        </div>
        <div style={{ display: 'flex', gap: '24px', fontSize: '14px', color: c.textMuted }}>
          <span>Usluge</span>
          <span>O nama</span>
          <span>Kontakt</span>
          <span>Galerija</span>
        </div>
        <div
          style={{
            padding: '8px 20px',
            background: c.ctaBg,
            color: c.ctaText,
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Nazovite nas
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          background: c.heroGradient,
          padding: '64px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Blueprint grid pattern */}
        {isBlueprint && (
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.06,
            backgroundImage: `linear-gradient(rgba(3,105,161,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(3,105,161,0.5) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />
        )}
        {themeKey === 'industrial' && (
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.05,
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(249,115,22,0.4) 0%, transparent 60%)`,
          }} />
        )}

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 16px', borderRadius: '999px', marginBottom: '24px', fontSize: '13px',
            background: themeKey === 'industrial' ? 'rgba(249,115,22,0.15)' : isBlueprint ? 'rgba(3,105,161,0.1)' : `${c.accent}15`,
            color: themeKey === 'industrial' ? '#FB923C' : isBlueprint ? '#0284C7' : c.accent,
            border: `1px solid ${themeKey === 'industrial' ? 'rgba(249,115,22,0.3)' : isBlueprint ? 'rgba(3,105,161,0.2)' : `${c.accent}30`}`,
          }}>
            <Award style={{ width: 14, height: 14 }} /> Profesionalno dijamantno rezanje od 2015.
          </div>

          <h1 style={{
            fontFamily: t.fonts.heading,
            fontSize: themeKey === 'industrial' ? '56px' : '48px',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: '16px',
            color: isBlueprint ? '#FFFFFF' : (isLight ? c.text : '#FFFFFF'),
            letterSpacing: themeKey === 'industrial' ? '2px' : '-0.5px',
            textTransform: themeKey === 'industrial' ? 'uppercase' : 'none',
          }}>
            {themeKey === 'industrial' ? 'REZANJE BETONA' : 'Precizno rezanje'}
            <br />
            <span style={{ color: themeKey === 'industrial' ? c.primary : isBlueprint ? '#38BDF8' : c.accent }}>
              {themeKey === 'industrial' ? 'BEZ KOMPROMISA' : themeKey === 'premium' ? 'bez kompromisa.' : 'armiranog betona'}
            </span>
          </h1>

          <p style={{
            fontSize: '18px', maxWidth: '520px', lineHeight: 1.6, marginBottom: '32px',
            color: isBlueprint ? '#CBD5E1' : (isLight ? c.textMuted : '#94A3B8'),
          }}>
            Dijamantno rezanje, busenje i izrada otvora u armiranom betonu.
            Profesionalna oprema, certificirani tim, brza izvedba.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 28px', borderRadius: '12px', fontWeight: 600, fontSize: '16px', cursor: 'pointer',
              background: c.ctaBg, color: c.ctaText,
              boxShadow: themeKey === 'industrial' ? '0 4px 20px rgba(249,115,22,0.4)' : themeKey === 'blueprint' ? '0 4px 20px rgba(249,115,22,0.3)' : '0 4px 20px rgba(28,25,23,0.15)',
            }}>
              <Phone style={{ width: 18, height: 18 }} /> Nazovite nas
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '14px 28px', borderRadius: '12px', fontWeight: 600, fontSize: '16px', cursor: 'pointer',
              background: 'transparent', border: `2px solid ${isLight && !isBlueprint ? c.border : 'rgba(255,255,255,0.2)'}`,
              color: isBlueprint ? '#FFFFFF' : (isLight ? c.text : '#FFFFFF'),
            }}>
              Vise o uslugama <ArrowRight style={{ width: 16, height: 16 }} />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px',
        background: c.border,
        borderBottom: `1px solid ${c.border}`,
      }}>
        {[
          { icon: <Ruler style={{ width: 20, height: 20 }} />, label: 'Preciznost', desc: 'Do 1mm tocnosti' },
          { icon: <Shield style={{ width: 20, height: 20 }} />, label: 'Sigurnost', desc: 'ISO certificirani' },
          { icon: <Clock style={{ width: 20, height: 20 }} />, label: 'Brzina', desc: 'Izlazak u 24h' },
        ].map((item, i) => (
          <div key={i} style={{
            background: isLight ? c.bgAlt : c.bgCard,
            padding: '24px', textAlign: 'center',
          }}>
            <div style={{ color: c.accent, marginBottom: '8px', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
            <div style={{ fontFamily: t.fonts.heading, fontWeight: 600, fontSize: '15px', marginBottom: '4px', letterSpacing: themeKey === 'industrial' ? '1px' : '0' }}>
              {themeKey === 'industrial' ? item.label.toUpperCase() : item.label}
            </div>
            <div style={{ fontSize: '13px', color: c.textMuted }}>{item.desc}</div>
          </div>
        ))}
      </section>

      {/* SERVICES */}
      <section style={{ padding: '48px 40px', background: isLight ? c.bg : c.bgAlt }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h2 style={{
            fontFamily: t.fonts.heading, fontSize: themeKey === 'industrial' ? '36px' : '32px',
            fontWeight: 700, marginBottom: '8px',
            letterSpacing: themeKey === 'industrial' ? '2px' : '-0.3px',
            textTransform: themeKey === 'industrial' ? 'uppercase' : 'none',
          }}>
            {themeKey === 'industrial' ? 'NASE USLUGE' : 'Nase usluge'}
          </h2>
          <p style={{ color: c.textMuted, fontSize: '16px' }}>Specijalizirani za najzahtjevnije projekte</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {[
            { icon: <Construction style={{ width: 28, height: 28 }} />, title: 'Dijamantno rezanje', desc: 'Precizno rezanje armiranog betona, zidova i podova bez vibracija i buke.' },
            { icon: <Drill style={{ width: 28, height: 28 }} />, title: 'Dijamantno busenje', desc: 'Busenje otvora 32-202mm za instalacije, ventilaciju i kanalizaciju.' },
            { icon: <Ruler style={{ width: 28, height: 28 }} />, title: 'Izrada otvora', desc: 'Novi otvori za vrata, prozore i ventilaciju uz staticku analizu.' },
          ].map((svc, i) => (
            <div key={i} style={{
              background: c.bgCard,
              border: `1px solid ${c.border}`,
              borderRadius: '16px',
              padding: '28px',
              transition: 'all 0.3s',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {themeKey === 'industrial' && (
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                  background: `linear-gradient(90deg, ${c.primary}, transparent)`,
                }} />
              )}
              {themeKey === 'premium' && (
                <div style={{
                  position: 'absolute', top: 0, left: 0, width: '3px', height: '100%',
                  background: c.accent,
                }} />
              )}
              <div style={{
                color: c.accent, marginBottom: '16px',
                background: `${c.accent}12`, width: '48px', height: '48px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: themeKey === 'industrial' ? '8px' : '12px',
              }}>
                {svc.icon}
              </div>
              <h3 style={{
                fontFamily: t.fonts.heading, fontSize: '18px', fontWeight: 600,
                marginBottom: '8px',
                letterSpacing: themeKey === 'industrial' ? '0.5px' : '0',
                textTransform: themeKey === 'industrial' ? 'uppercase' : 'none',
              }}>
                {svc.title}
              </h3>
              <p style={{ fontSize: '14px', color: c.textMuted, lineHeight: 1.6 }}>{svc.desc}</p>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '4px', marginTop: '16px',
                color: c.accent, fontSize: '14px', fontWeight: 600,
              }}>
                Saznajte vise <ChevronRight style={{ width: 16, height: 16 }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px',
        padding: '40px',
        background: isLight ? c.bgAlt : c.bg,
        borderTop: `1px solid ${c.border}`,
      }}>
        {[
          { icon: <Phone style={{ width: 20, height: 20 }} />, label: 'Telefon', value: '+385 91 945 1637', sub: 'Dostupni 0-24' },
          { icon: <Mail style={{ width: 20, height: 20 }} />, label: 'Email', value: 'info@pdc.hr', sub: 'Odgovaramo isti dan' },
          { icon: <MapPin style={{ width: 20, height: 20 }} />, label: 'Lokacija', value: 'Rijeka, Hrvatska', sub: 'Cijela Hrvatska' },
        ].map((item, i) => (
          <div key={i} style={{
            background: c.bgCard, borderRadius: '14px', padding: '24px',
            border: `1px solid ${c.border}`, textAlign: 'center',
          }}>
            <div style={{ color: c.accent, display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>{item.icon}</div>
            <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: c.textMuted, marginBottom: '4px' }}>{item.label}</div>
            <div style={{ fontFamily: t.fonts.heading, fontWeight: 600, fontSize: '16px', marginBottom: '4px' }}>{item.value}</div>
            <div style={{ fontSize: '13px', color: c.textMuted }}>{item.sub}</div>
          </div>
        ))}
      </section>

      {/* WHY PDC */}
      <section style={{ padding: '48px 40px', background: isLight ? c.bg : c.bgAlt }}>
        <h2 style={{
          fontFamily: t.fonts.heading, fontSize: themeKey === 'industrial' ? '32px' : '28px',
          fontWeight: 700, marginBottom: '24px', textAlign: 'center',
          letterSpacing: themeKey === 'industrial' ? '2px' : '-0.3px',
          textTransform: themeKey === 'industrial' ? 'uppercase' : 'none',
        }}>
          {themeKey === 'industrial' ? 'ZASTO PDC?' : 'Zasto odabrati PDC?'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', maxWidth: '640px', margin: '0 auto' }}>
          {[
            'Profesionalna Husqvarna oprema',
            'Certificirani i iskusni operateri',
            'Izlazak na teren u 24 sata',
            'Besplatna procjena na licu mjesta',
            'Rad bez vibracija i prasine',
            'Garancija na sve radove',
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 0' }}>
              <CheckCircle2 style={{ width: 18, height: 18, color: c.accent, flexShrink: 0 }} />
              <span style={{ fontSize: '14px' }}>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '24px 40px', borderTop: `1px solid ${c.border}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: isLight ? c.bgAlt : c.bg,
        fontSize: '13px', color: c.textMuted,
      }}>
        <span>&copy; 2026 <strong style={{ color: c.text }}>PDC</strong>. Sva prava pridrzana.</span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>Usluge</span>
          <span>Kontakt</span>
          <span>Partneri</span>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FULLSCREEN MODAL                                                   */
/* ------------------------------------------------------------------ */

function FullscreenPreview({ themeKey, onClose }: { themeKey: ThemeKey; onClose: () => void }) {
  const t = themes[themeKey];

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex', flexDirection: 'column',
      overflow: 'auto',
    }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 10,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 32px',
        background: 'rgba(0,0,0,0.9)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}>
        <div>
          <span style={{ fontFamily: t.fonts.heading, fontSize: '20px', fontWeight: 700, color: '#fff' }}>{t.name}</span>
          <span style={{ color: 'rgba(255,255,255,0.5)', marginLeft: '12px', fontSize: '14px' }}>{t.subtitle}</span>
        </div>
        <button onClick={onClose} style={{
          background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '8px',
          padding: '8px 16px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '14px',
        }}>
          <X style={{ width: 16, height: 16 }} /> Zatvori
        </button>
      </div>
      <div style={{ maxWidth: '1200px', width: '100%', margin: '32px auto', padding: '0 32px' }}>
        <style>{`@import url('${t.fonts.importUrl}');`}</style>
        <MiniSite themeKey={themeKey} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SHOWCASE PAGE                                                      */
/* ------------------------------------------------------------------ */

export function ThemeShowcase() {
  const [fullscreen, setFullscreen] = useState<ThemeKey | null>(null);

  const allFontImports = Object.values(themes).map(t => t.fonts.importUrl);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #09090B 0%, #18181B 50%, #09090B 100%)',
      color: '#FAFAFA',
      fontFamily: "'Inter', sans-serif",
    }}>
      {allFontImports.map((url, i) => (
        <style key={i}>{`@import url('${url}');`}</style>
      ))}

      {/* Header */}
      <div style={{ textAlign: 'center', padding: '64px 24px 48px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px', borderRadius: '999px', marginBottom: '20px', fontSize: '13px',
          background: 'rgba(249,115,22,0.1)', color: '#FB923C',
          border: '1px solid rgba(249,115,22,0.2)',
        }}>
          <Star style={{ width: 14, height: 14 }} /> UI/UX Pro Max - Theme Preview
        </div>
        <h1 style={{ fontSize: '48px', fontWeight: 700, marginBottom: '12px', letterSpacing: '-1px' }}>
          Izaberi temu za <span style={{ color: '#F97316' }}>PDC.hr</span>
        </h1>
        <p style={{ color: '#71717A', fontSize: '18px', maxWidth: '560px', margin: '0 auto' }}>
          Tri razlicita dizajn smjera. Klikni na "Prikazi u punom ekranu" za detaljniji pregled.
        </p>
      </div>

      {/* Theme Cards */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px 80px' }}>
        {(Object.keys(themes) as ThemeKey[]).map((key, idx) => {
          const t = themes[key];
          return (
            <div key={key} style={{ marginBottom: '80px' }}>
              {/* Theme Header */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                marginBottom: '24px', paddingBottom: '16px',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span style={{
                      width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700,
                      background: 'rgba(249,115,22,0.15)', color: '#F97316',
                    }}>
                      {idx + 1}
                    </span>
                    <h2 style={{ fontFamily: t.fonts.heading, fontSize: '28px', fontWeight: 700, letterSpacing: key === 'industrial' ? '2px' : '-0.3px' }}>
                      {t.name}
                    </h2>
                  </div>
                  <p style={{ color: '#71717A', fontSize: '15px', maxWidth: '600px' }}>{t.description}</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', flexShrink: 0 }}>
                  {/* Color swatches */}
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    {[t.colors.bg, t.colors.primary, t.colors.accent, t.colors.ctaBg, t.colors.textMuted].map((c, i) => (
                      <div key={i} style={{
                        width: '24px', height: '24px', borderRadius: '6px',
                        background: c, border: '2px solid rgba(255,255,255,0.1)',
                      }} title={c} />
                    ))}
                  </div>
                  <button
                    onClick={() => setFullscreen(key)}
                    style={{
                      padding: '10px 20px', borderRadius: '10px', fontSize: '14px', fontWeight: 600,
                      background: '#F97316', color: '#0F172A', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '6px',
                    }}
                  >
                    Prikazi u punom ekranu <ArrowRight style={{ width: 14, height: 14 }} />
                  </button>
                </div>
              </div>

              {/* Font info */}
              <div style={{
                display: 'flex', gap: '24px', marginBottom: '20px', fontSize: '13px', color: '#71717A',
              }}>
                <span>
                  <strong style={{ color: '#A1A1AA' }}>Headings:</strong>{' '}
                  <span style={{ fontFamily: t.fonts.heading, color: '#D4D4D8' }}>{t.fonts.heading.split("'")[1]}</span>
                </span>
                <span>
                  <strong style={{ color: '#A1A1AA' }}>Body:</strong>{' '}
                  <span style={{ fontFamily: t.fonts.body, color: '#D4D4D8' }}>{t.fonts.body.split("'")[1]}</span>
                </span>
              </div>

              {/* Mini site render */}
              <MiniSite themeKey={key} />
            </div>
          );
        })}
      </div>

      {/* Fullscreen modal */}
      {fullscreen && <FullscreenPreview themeKey={fullscreen} onClose={() => setFullscreen(null)} />}
    </div>
  );
}
