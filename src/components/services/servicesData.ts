import { images } from '../../assets/images';

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: 'diamond-cutting',
    title: 'Diamond Wall Sawing',
    description: 'Precision cutting of concrete surfaces using state-of-the-art diamond technology for clean, accurate results.',
    features: [
      'Wall and floor cutting capabilities',
      'Precision cutting up to 700mm depth',
      'Vibration-free, no structural damage',
      'Perfect for renovation and adaptation projects',
      'Minimal dust and noise generation'
    ],
    image: images.services.diamondCutting
  },
  {
    id: 'concrete-drilling',
    title: 'Core Drilling',
    description: 'Professional drilling of various diameter holes in reinforced concrete and other construction materials.',
    features: [
      'Diameters from 32mm to 202mm',
      'Vertical and horizontal drilling',
      'Minimal dust and noise',
      'Ideal for utility installations',
      'Clean, precise holes every time'
    ],
    image: images.services.concreteDrilling
  },
  {
    id: 'opening-creation',
    title: 'Opening Creation',
    description: 'Expert creation of openings for windows, doors, and installations in concrete structures with precision.',
    features: [
      'Laser-accurate measurements',
      'Structural integrity analysis',
      'Fast project completion',
      'Clean finishing cuts',
      'Comprehensive safety protocols'
    ],
    image: images.services.openingCreation
  }
];