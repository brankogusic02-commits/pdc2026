import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { ServiceItem } from './ServiceItem';
import { services } from './servicesData';

export function ServiceAccordion() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  return (
    <div className="space-y-2">
      {services.map((service, index) => (
        <ServiceItem
          key={service.id}
          service={service}
          isActive={activeIndex === index}
          onClick={() => setActiveIndex(activeIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}