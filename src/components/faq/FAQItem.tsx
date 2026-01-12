import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem as FAQItemType } from './faqData';

interface FAQItemProps {
  item: FAQItemType;
  isActive: boolean;
  onClick: () => void;
}

export function FAQItem({ item, isActive, onClick }: FAQItemProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-md">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left group"
      >
        <h3 className="text-lg font-semibold pr-8 text-slate-900 group-hover:text-slate-700 transition-colors">{item.question}</h3>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-slate-900 rotate-180' : 'group-hover:bg-slate-200'}`}>
          {isActive ? (
            <Minus className="h-4 w-4 text-white" />
          ) : (
            <Plus className="h-4 w-4 text-slate-900" />
          )}
        </div>
      </button>

      <div className={`overflow-hidden transition-all duration-300 ${isActive ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-6 pb-6">
          <p className="text-slate-600 leading-relaxed">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}