import { useLanguage } from '../i18n';
import { partnerCopy } from '../content/partners';
import { SectionHead } from '../ui/bits';
import { Breadcrumb, Section } from './LandingParts';
import { ContactSection } from './HomePage';

const IMGS: [string, number, number][] = [
  ['habitat-1', 800, 687],
  ['habitat-3', 800, 667],
  ['habitat-2', 795, 1024],
  ['habitat-7', 800, 766],
  ['habitat-spyder', 800, 800],
  ['habitat-5', 763, 1024],
];

export function HabitatGlassPage() {
  const { language, t } = useLanguage();
  const o = partnerCopy[language].habitatGlass;
  const base = t.partners.items.habitatGlass;
  const d = { ...base, hero: { ...base.hero, subtitle: o.subtitle }, intro: o.intro, portfolioTitle: o.portfolioTitle };
  const hr = language === 'hr';
  return (
    <>
      <Breadcrumb current="Habitat Glass" />
      <section className="wrap pb-16 pt-8">
        <p className="label inline-block bg-signal px-2 py-1 text-ink">PDC × Habitat Glass</p>
        <h1 className="display mt-6 max-w-5xl text-5xl sm:text-7xl">{d.hero.title}</h1>
        <p className="mt-6 max-w-2xl text-xl text-ink-3">{d.hero.subtitle}</p>
        <div className="prose-pdc mt-10 grid max-w-5xl gap-6 text-lg leading-relaxed text-ink-3 md:grid-cols-2">
          {d.intro.map((p: string) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>
      <Section tone="paper-2">
        <SectionHead title={hr ? 'Što nudimo zajedno' : 'What we offer together'} />
        <ul className="mt-10 border-b border-ink md:ml-[16.666%]">
          {d.services.map((s: string) => (
            <li key={s} className="flex gap-3 border-t border-ink py-4 text-lg">
              <span className="mt-2.5 h-2 w-2 shrink-0 bg-signal" aria-hidden />
              {s}
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHead title={d.portfolioTitle} lead={o.portfolioNote} />
        <table className="mt-10 w-full text-left md:ml-[16.666%] md:w-5/6">
          <tbody>
            {d.portfolio.map((p: { project: string; location: string }) => (
              <tr key={p.project} className="border-t border-ink last:border-b">
                <th scope="row" className="py-4 text-lg font-bold">{p.project}</th>
                <td className="py-4 text-right font-mono text-sm text-ink-mute">{p.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3">
          {IMGS.map(([n, w, h]) => (
            <img key={n} src={`/img/${n}-800.webp`} width={w} height={h} loading="lazy" alt="Habitat Glass projekt, staklena fasada" className="aspect-square w-full object-cover" />
          ))}
        </div>
      </Section>
      <ContactSection source="partners/habitat-glass" title={d.cta} />
    </>
  );
}
