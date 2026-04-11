import { Plus, Minus, ArrowRight } from 'lucide-react';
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
  isActive: boolean;
  onClick: () => void;
}

export function ServiceItem({ service, isActive, onClick }: ServiceItemProps) {
  const { t } = useLanguage();
  const slug = (t.services as { landingPageSlugs?: Record<string, string> }).landingPageSlugs?.[
    service.id
  ];
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 ${isActive ? 'shadow-xl' : 'hover:shadow-md'}`}>
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-8 text-left group"
      >
        <h3 className="text-2xl font-semibold text-slate-900 group-hover:text-slate-700 transition-colors">{service.title}</h3>
        <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-slate-900 rotate-180' : 'group-hover:bg-slate-200'}`}>
          {isActive ? (
            <Minus className="h-5 w-5 text-white" />
          ) : (
            <Plus className="h-5 w-5 text-slate-900" />
          )}
        </div>
      </button>

      <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-[2000px]' : 'max-h-0'}`}>
        <div className="grid md:grid-cols-2 gap-8 p-8 pt-0">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">{service.description}</p>
            <ul className="space-y-3">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-[#E9B308]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-[#E9B308] rounded-full" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            {slug && (
              <Link
                to={`/usluge/${slug}`}
                className="inline-flex items-center gap-2 mt-2 px-5 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow-md group/cta"
              >
                {(t.services as { learnMore?: string }).learnMore ?? 'Saznajte više'}
                <ArrowRight className="h-4 w-4 group-hover/cta:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
          <div className="relative aspect-video md:aspect-square rounded-xl overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}