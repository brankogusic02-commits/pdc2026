import { Plus, Minus, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n';

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

interface ServiceItemProps {
  service: Service;
  index: number;
  isActive: boolean;
  onClick: () => void;
}

export function ServiceItem({ service, index, isActive, onClick }: ServiceItemProps) {
  const { t } = useLanguage();
  const slug = (t.services as { landingPageSlugs?: Record<string, string> }).landingPageSlugs?.[
    service.id
  ];
  const num = String(index + 1).padStart(2, '0');

  return (
    <div
      className={`overflow-hidden border-x border-b border-graphite-200 transition-colors duration-300 first:rounded-t-2xl first:border-t last:rounded-b-2xl ${
        isActive ? 'bg-graphite-950 text-white' : 'bg-white hover:bg-concrete-50'
      }`}
    >
      <button
        onClick={onClick}
        className="group flex w-full items-center gap-5 p-6 text-left md:p-8"
        aria-expanded={isActive}
      >
        <span
          className={`font-mono text-sm font-medium tabular-nums ${
            isActive ? 'text-amber-400' : 'text-graphite-400'
          }`}
        >
          {num}
        </span>
        <h3
          className={`flex-1 font-display text-xl font-semibold tracking-tight md:text-2xl ${
            isActive ? 'text-white' : 'text-graphite-950'
          }`}
        >
          {service.title}
        </h3>
        <span
          className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isActive ? 'bg-amber-500 text-graphite-950' : 'bg-graphite-100 text-graphite-900 group-hover:bg-graphite-200'
          }`}
        >
          {isActive ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
        </span>
      </button>

      <div
        className={`grid transition-all duration-500 ease-out ${
          isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid gap-8 p-6 pt-0 md:grid-cols-2 md:p-8 md:pt-0">
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-graphite-200 md:text-lg">{service.description}</p>
              <ul className="space-y-3">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-graphite-100">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-500/20">
                      <Check className="h-3 w-3 text-amber-400" />
                    </span>
                    <span className="text-sm md:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
              {slug && (
                <Link
                  to={`/usluge/${slug}`}
                  className="btn-amber group/cta mt-2 text-sm"
                >
                  {(t.services as { learnMore?: string }).learnMore ?? 'Saznajte više'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                </Link>
              )}
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 md:aspect-square">
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
