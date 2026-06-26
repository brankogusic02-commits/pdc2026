
import { Plus, Minus } from 'lucide-react';
import { FAQItem as FAQItemType } from './faqData';

interface FAQItemProps {
  item: FAQItemType;
  isActive: boolean;
  onClick: () => void;
}

export function FAQItem({ item, isActive, onClick }: FAQItemProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
        isActive ? 'border-amber-500/60 bg-white shadow-card' : 'border-graphite-200 bg-white hover:border-graphite-300'
      }`}
    >
      <button
        onClick={onClick}
        className="group flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
        aria-expanded={isActive}
      >
        <h3 className="font-display text-base font-semibold text-graphite-950 md:text-lg">{item.question}</h3>
        <span
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isActive ? 'bg-amber-500 text-graphite-950' : 'bg-graphite-100 text-graphite-900 group-hover:bg-graphite-200'
          }`}
        >
          {isActive ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      <div className={`grid transition-all duration-300 ease-out ${isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <p className="px-5 pb-6 leading-relaxed text-graphite-600 md:px-6">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}