// Generated editorial imagery (images-v2). Provenance and QC: docs/image-credits.md, docs/imagery-qc.md.
import hero from '../assets/v2/hero-wide.jpg';
import hero45 from '../assets/v2/hero-4x5.jpg';
import hero1610 from '../assets/v2/hero-16x10.jpg';
import water from '../assets/v2/water-research-wide.jpg';
import pillar02 from '../assets/v2/pillar02-bioinfo.jpg';
import pillar05 from '../assets/v2/pillar05-floral.jpg';
import pillar10 from '../assets/v2/pillar10-remediation.jpg';
import health from '../assets/v2/integrative-health.jpg';
import health45 from '../assets/v2/integrative-health-4x5-wide.jpg';
import food from '../assets/v2/food-lab.jpg';
import regeneration from '../assets/v2/regeneration-2x.jpg';
import regenerationWide from '../assets/v2/regeneration-wide.jpg';
import studio from '../assets/v2/ananta-studio-wide.jpg';
import collaboration from '../assets/v2/collaboration-wide.jpg';
import about from '../assets/v2/about-archive.jpg';
import study from '../assets/v2/section1-study.jpg';
import pillar13 from '../assets/v2/pillar13-ai.jpg';
import involved from '../assets/v2/get-involved.jpg';
// Round 2 presentation plates, generated from description; not photographs of the Foundation's own products.
import clayBottle from '../assets/v2/clay-bottle-hero.jpg';
import khad from '../assets/v2/natural-khad.jpg';
import wellness from '../assets/v2/biowell-space.jpg';
import pani from '../assets/v2/jaisa-pani-vaisi-vani.jpg';
import ann from '../assets/v2/jaisa-ann-vaisa-man.jpg';

export const plates = {
  hero: { src: hero, alt: 'A researcher walks along a sunlit laboratory corridor beside a living green wall.' },
  hero45: { src: hero45, alt: 'Hands focusing a brass microscope above a lit dish of aquatic plants.' },
  hero1610: { src: hero1610, alt: 'Hands focusing a brass microscope above a lit dish of aquatic plants.' },
  water: { src: water, alt: 'A clay water vessel beside laboratory glassware filled with clear blue water.' },
  pillar02: { src: pillar02, alt: 'A researcher at a desk studying anatomical wall charts beside an anatomical torso model and glass specimen jars.' },
  pillar05: { src: pillar05, alt: 'A researcher examining a flower through a hand lens among potted flowering plants in a sunlit glasshouse.' },
  pillar10: { src: pillar10, alt: 'A field researcher crouching at a riverbank, filling a glass sample bottle beside a tray of bottles and young saplings.' },
  health: { src: health, alt: 'A researcher at a microscope beside herbs, roots and a stone mortar.' },
  health45: { src: health45, alt: 'A brass mortar of crushed herbs beside roots and laboratory extraction glassware.' },
  food: { src: food, alt: 'Fresh produce, grains and sprouts on a laboratory bench beside an analytical balance.' },
  regeneration: { src: regeneration, alt: 'Morning light through a young forest beside a winding path.' },
  regenerationWide: { src: regenerationWide, alt: 'Dawn light through a misty forest edge, where a field worker kneels with a sample tray beside a stream.' },
  studio: { src: studio, alt: 'Two armchairs before a bookshelf in a studio, with a camera on a tripod.' },
  collaboration: { src: collaboration, alt: 'Researchers in discussion around a table in a sunlit room.' },
  about: { src: about, alt: 'Hands turning the page of a large illustrated atlas in a library, under a brass lamp.' },
  study: { src: study, alt: 'A woman reading at a wooden desk beside a sunlit window, with a carafe of water and a brass compass.' },
  pillar13: { src: pillar13, alt: 'A researcher studying printed charts at a desk with notebooks, a laptop and a brass lamp.' },
  involved: { src: involved, alt: 'Two colleagues in conversation while walking through a stone colonnade beside a garden.' },
  clayBottle: { src: clayBottle, alt: 'A terracotta bottle with a clay cap beside a brass tumbler of water on a stone ledge.' },
  khad: { src: khad, alt: 'Cupped hands holding dark soil with young seedlings above rows of crops.' },
  wellness: { src: wellness, alt: 'A quiet room with a reclining chair, plants and a person seated at a desk.' },
  pani: { src: pani, alt: 'Water poured from a brass vessel into a glass in a garden.' },
  ann: { src: ann, alt: 'A brass platter of rice, lentils, vegetables and flatbread, with hands serving from a bowl.' },
} as const;
export type PlateName = keyof typeof plates;

// Brief mapping: one plate per pillar; shared masters use distinct crops.
export const pillarPlates: { name: PlateName; position: string }[] = [
  { name: 'study', position: 'centre' }, { name: 'pillar02', position: 'centre' },
  { name: 'water', position: 'centre' }, { name: 'health', position: 'left' },
  { name: 'pillar05', position: 'centre' }, { name: 'health', position: 'right' },
  { name: 'food', position: 'centre' }, { name: 'regeneration', position: 'right' },
  { name: 'regeneration', position: 'centre' }, { name: 'pillar10', position: 'centre' },
  { name: 'regeneration', position: 'bottom' }, { name: 'collaboration', position: 'centre' },
  { name: 'pillar13', position: 'centre' },
];

