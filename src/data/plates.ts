// Generated editorial imagery (images-v2). Provenance and QC: docs/image-credits.md, docs/imagery-qc.md.
import hero from '../assets/v2/hero.jpg';
import hero45 from '../assets/v2/hero-4x5.jpg';
import hero1610 from '../assets/v2/hero-16x10.jpg';
import water from '../assets/v2/water-research.jpg';
import consciousness from '../assets/v2/consciousness.jpg';
import health from '../assets/v2/integrative-health.jpg';
import health45 from '../assets/v2/integrative-health-4x5.jpg';
import food from '../assets/v2/food-lab.jpg';
import regeneration from '../assets/v2/regeneration.jpg';
import studio from '../assets/v2/ananta-studio.jpg';
import collaboration from '../assets/v2/collaboration.jpg';
import about from '../assets/v2/about.jpg';

export const plates = {
  hero: { src: hero, alt: 'A researcher walks along a sunlit laboratory corridor beside a living green wall.' },
  hero45: { src: hero45, alt: 'Hands focusing a brass microscope above a lit dish of aquatic plants.' },
  hero1610: { src: hero1610, alt: 'Hands focusing a brass microscope above a lit dish of aquatic plants.' },
  water: { src: water, alt: 'A clay water vessel beside laboratory glassware filled with clear blue water.' },
  consciousness: { src: consciousness, alt: 'A person meditating while wearing sensors, with a brain-activity display nearby.' },
  health: { src: health, alt: 'A researcher at a microscope beside herbs, roots and a stone mortar.' },
  health45: { src: health45, alt: 'A brass mortar of crushed herbs beside roots and laboratory extraction glassware.' },
  food: { src: food, alt: 'Fresh produce, grains and sprouts on a laboratory bench beside an analytical balance.' },
  regeneration: { src: regeneration, alt: 'Morning light through a young forest beside a winding path.' },
  studio: { src: studio, alt: 'Two armchairs before a bookshelf in a studio, with a camera on a tripod.' },
  collaboration: { src: collaboration, alt: 'Researchers in discussion around a table in a sunlit room.' },
  about: { src: about, alt: 'A glass-fronted institutional building at dusk, reflected in a pool.' },
} as const;
export type PlateName = keyof typeof plates;

// Brief mapping: one plate per pillar; shared masters use distinct crops.
export const pillarPlates: { name: PlateName; position: string }[] = [
  { name: 'consciousness', position: 'left' }, { name: 'consciousness', position: 'right' },
  { name: 'water', position: 'centre' }, { name: 'health', position: 'left' },
  { name: 'regeneration', position: 'left' }, { name: 'health', position: 'right' },
  { name: 'food', position: 'centre' }, { name: 'regeneration', position: 'right' },
  { name: 'regeneration', position: 'centre' }, { name: 'regeneration', position: 'top' },
  { name: 'regeneration', position: 'bottom' }, { name: 'collaboration', position: 'centre' },
  { name: 'about', position: 'centre' },
];

// Master files on disk, for build-time byte-budget measurement.
export const plateFiles: Record<PlateName, string> = {
  hero: 'src/assets/v2/hero.jpg',
  hero45: 'src/assets/v2/hero-4x5.jpg',
  hero1610: 'src/assets/v2/hero-16x10.jpg',
  water: 'src/assets/v2/water-research.jpg',
  consciousness: 'src/assets/v2/consciousness.jpg',
  health: 'src/assets/v2/integrative-health.jpg',
  health45: 'src/assets/v2/integrative-health-4x5.jpg',
  food: 'src/assets/v2/food-lab.jpg',
  regeneration: 'src/assets/v2/regeneration.jpg',
  studio: 'src/assets/v2/ananta-studio.jpg',
  collaboration: 'src/assets/v2/collaboration.jpg',
  about: 'src/assets/v2/about.jpg',
};
