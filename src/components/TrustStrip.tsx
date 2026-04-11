import { ShieldCheck, Gauge, Sparkles, Clock, Hammer, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n';

// Small trust / positioning block used on the homepage to reinforce the
// "precise, vibration-free, statics-safe" message without redesigning the page.
// Uses the same card pattern, colors and typography as the rest of the site.

const ICONS = [ShieldCheck, Gauge, Sparkles, Clock, Hammer, Wrench];

type TrustItem = { title: string; description: string };

export function TrustStrip() {
  const { t } = useLanguage();
  // `trust` is added in translations for both languages. Cast for type safety without
  // widening the shared translation type across the whole codebase.
  const trust = (t as unknown as {
    trust?: { title: string; subtitle: string; items: TrustItem[] };
  }).trust;

  if (!trust) return null;

  return (
    <section
      aria-label={trust.title}
      className="py-20 md:py-24 border-t border-slate-200 bg-slate-50/50"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent font-bold">
            {trust.title}
          </h2>
          <p className="text-lg text-slate-600">{trust.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trust.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#E9B308]/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-[#E9B308]" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
