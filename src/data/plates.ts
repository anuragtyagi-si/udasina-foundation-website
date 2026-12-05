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
import about from '../assets/v2/about-archive.jpg';
import study from '../assets/v2/section1-study.jpg';
import pillar13 from '../assets/v2/pillar13-ai.jpg';
import involved from '../assets/v2/get-involved.jpg';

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
  about: { src: about, alt: 'Hands turning the page of a large illustrated atlas in a library, under a brass lamp.' },
  study: { src: study, alt: 'A woman reading at a wooden desk beside a sunlit window, with a carafe of water and a brass compass.' },
  pillar13: { src: pillar13, alt: 'A researcher studying printed charts at a desk with notebooks, a laptop and a brass lamp.' },
  involved: { src: involved, alt: 'Two colleagues in conversation while walking through a stone colonnade beside a garden.' },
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
  { name: 'pillar13', position: 'centre' },
];

