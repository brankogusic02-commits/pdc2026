import { Plus, Minus } from 'lucide-react';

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

      <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-[800px]' : 'max-h-0'}`}>
        <div className="grid md:grid-cols-2 gap-8 p-8 pt-0">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">{service.description}</p>
            <ul className="space-y-3">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-square rounded-xl overflow-hidden">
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