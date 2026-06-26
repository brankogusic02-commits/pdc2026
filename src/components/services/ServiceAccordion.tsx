import { useState } from 'react';
import { ServiceItem } from './ServiceItem';
import { images } from '../../assets/images';
import { useLanguage } from '../../i18n';

// Map service IDs to their images
const serviceImages: Record<string, string> = {
  'diamond-cutting': images.services.diamondCutting,
  'concrete-drilling': images.services.concreteDrilling,
  'opening-creation': images.services.openingCreation,
  'concrete-grinding': images.services.concreteGrinder,
};

export function ServiceAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      {t.services.items.map((service, index) => (
        <ServiceItem
          key={service.id}
          index={index}
          service={{
            ...service,
            image: serviceImages[service.id] || ''
          }}
          isActive={activeIndex === index}
          onClick={() => setActiveIndex(activeIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}