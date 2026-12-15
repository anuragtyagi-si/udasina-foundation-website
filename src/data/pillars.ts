import content from './content.json';

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;
export const clusters = [
  { id: 'A', title: 'Consciousness & Bioinformation', short: 'Consciousness & Bioinformation', description: 'Investigating consciousness, biological information and measurable human responses.', members: [1, 2, 4, 5] },
  { id: 'B', title: 'Body, Water, Food & Traditional Health', short: 'Body, Water & Health', description: 'Examining water, nutrition and traditional health systems through scientific inquiry.', members: [3, 6, 7] },
  { id: 'C', title: 'Planet & Ecosystems', short: 'Planet & Ecosystems', description: 'Connecting biological resources, environmental quality and ecological regeneration.', members: [8, 9, 10, 11] },
  { id: 'D', title: 'Knowledge & AI', short: 'Knowledge & AI', description: 'Making knowledge accessible and investigating responsible technological development.', members: [12, 13] },
] as const;

// DRAFT CONTENT PENDING CLIENT REVIEW: all editorial fields for pillars 1, 2,
// and 4–13 are drafts from the client activity table and Premium v2 pack.
// Pillar 3 vision/focus/flagship/contribution/playlist preserve the client-polished v2 copy.
// Added questions, methods, milestones and outputs below are proposed editorial
// framing pending review, NOT claims of active laboratories, findings or efficacy.
const questions = [
  'How can consciousness-related questions be investigated through measurable biology?',
  'How can traditional models of human organisation be examined without presuming equivalence?',
  'What can be measured about water quality, water storage materials and the interactions of water with biological molecules?',
  'Which biological responses can be measured when traditional interventions are studied?',
  'How can controlled studies clarify the evidence around floral-based approaches?',
  'How can traditional health systems be investigated with scientific rigour?',
  'How do natural nutrition and everyday practices relate to metabolic health?',
  'How can biological resource cycles support regenerative agriculture?',
  'How can ecological restoration connect the wellbeing of animals, soil and forests?',
  'How can assessment of water, soil and air inform pollution mitigation?',
  'How can biological processes contribute to environmental regeneration?',
  'How can complex scientific questions become accessible public knowledge?',
  'How can artificial intelligence serve research and education responsibly?',
];
const outcomes = [
  'Clarifying testable questions about consciousness and biological regulation.',
  'Examining the testability and limitations of traditional human-system models.',
  'Evaluating water quality and sustainable water storage materials.',
  'Building a clearer evidence base around traditional interventions.',
  'Evaluating emotional wellbeing through controlled investigation.',
  'Distinguishing traditional concepts, hypotheses and validated findings.',
  'Investigating evidence-informed nutrition and lifestyle practices.',
  'Exploring responsible resource utilisation and regenerative practices.',
  'Connecting animal welfare with the restoration of natural systems.',
  'Assessing environmental quality and pollution mitigation approaches.',
  'Investigating ecological technologies grounded in biological processes.',
  'Sharing interdisciplinary knowledge through responsible communication.',
  'Exploring ethical, human-centred applications of artificial intelligence.',
];
const methods = [
  'Proposed controlled studies would examine selected practices alongside autonomic regulation and physiological response patterns. Resonance is treated as an investigable phenomenon in biological systems, not an established therapeutic mechanism.',
  'Documentation of Pañcakośa and Prāṇa would be considered alongside bioelectric and physiological parameters. Comparative work would explicitly distinguish traditional descriptions from measurable biological models.',
  'Proposed comparative evaluation would examine traditional and contemporary storage materials, physicochemical properties, microbial safety and water–biomolecule interactions. The clay-based bottle remains a proposed prototype.',
  'Proposed controlled investigations would document selected interventions and examine autonomic, inflammatory and physiological response parameters. Study design and interpretation would not presume therapeutic efficacy.',
  'Proposed controlled clinical studies would use predefined emotional wellbeing, stress and sleep measures, with critical evaluation of findings and limitations.',
  'Proposed research would document selected concepts and practices within Ayurveda, Yoga and homeopathy, then evaluate testable questions using controlled designs and measurable biological parameters.',
  'Proposed dietary and lifestyle intervention studies would examine natural nutrition, metabolic health and relevant biological responses within the Food & Conscious Living Laboratory framework.',
  'Proposed investigation would examine organic biomass, temple flower waste and cow-derived biological resources in relation to soil fertility and regenerative agriculture, with humane animal stewardship.',
  'Proposed ecological investigation would connect biodiversity, animal welfare, forest restoration and soil regeneration. Methods and site-specific evaluation plans remain to be defined.',
  'Proposed assessment would examine water, soil and air quality, identify environmental contamination questions and evaluate sustainable pollution mitigation approaches.',
  'Proposed studies would examine bioremediation, phytoremediation, soil microbiome processes and organic biomass in relation to ecological restoration.',
  'Proposed activity would develop scientific documentation, publications, educational programmes and ANANTA content. Communication would distinguish open questions from established evidence.',
  'Proposed research would examine scientific data integration, research informatics and educational technologies against ethical considerations and human-centred objectives. Tools and evaluation protocols remain to be specified.',
];
// Design Direction v2 §2.4: colour role and card descriptor per pillar (client-approved matrix).
export const roles = ['wisdom','science','science','wisdom','nature','wisdom','wisdom','nature','nature','nature','nature','science','science'] as const;
export type Role = (typeof roles)[number];
export const roleLabel: Record<Role, string> = { science: 'Science', wisdom: 'Wisdom', nature: 'Nature' };
const descriptors = [
  'Investigating how consciousness, harmonic resonance, and bioinformational fields interact within living systems.',
  'Mapping interconnected informational layers across cellular, neural, and systemic human physiology.',
  'Examining water\'s physicochemical properties, storage materials and interactions with biological molecules.',
  'Exploring integrative pathways through which informational coherence supports multiscale health and restoration.',
  'Studying subtle signalling, resilience, and bioinformational dynamics within plant and floral ecosystems.',
  'Translating classical holistic frameworks into structured, testable models of modern systems biology.',
  'Investigating how food quality, preparation, and conscious living patterns shape long-term vitality.',
  'Designing closed-loop biological cycles that transform organic streams into regenerative resources.',
  'Advancing interdisciplinary frameworks to restore ecological balance across interconnected planetary systems.',
  'Researching clean, biologically aligned strategies for environmental remediation and pollution mitigation.',
  'Partnering with natural ecological processes to rebuild resilient habitats, soils, and biodiversity.',
  'Articulating complex interdisciplinary inquiry with clarity, rigour, and accessibility for global dialogue.',
  'Shaping computational intelligence frameworks guided by human consciousness, transparency, and ethical stewardship.',
];
export const pillars = content.pillars.map((p, i) => {
  const cluster = clusters.find(c => (c.members as readonly number[]).includes(p.number))!;
  const slug = p.title.toLowerCase().normalize('NFKD').replace(/[–—]/g, '-').replace(/&/g, 'and').replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-');
  return {
    ...p, slug, cluster: cluster.id, clusterTitle: cluster.title,
    question: questions[i], outcome: outcomes[i], role: roles[i], descriptor: descriptors[i],
    caveat: p.number === 3 ? 'No consciousness–genome mechanism is established or claimed.' : 'Proposed research. No findings, mechanisms or benefits are claimed.',
    // Only client-approved specifics are listed as measurements; everything else is labelled undecided.
    measures: p.number === 3 ? ['Water storage materials: comparative evaluation of traditional and contemporary materials.', 'Microbial safety of stored water.']
      : p.number === 9 ? [] : p.focus.slice(0, 3),
    measuresNote: p.number === 3 ? 'Specific parameters, protocols and timeframes are not yet decided.'
      : p.number === 9 ? 'Site-specific ecological evaluation is still to be defined. No measurements have been decided.'
      : 'Candidate assessment areas only. Outcome measures, protocols and timeframes are not yet decided.',
    status: 'Proposed', lead: null, citations: [] as string[],
    editorialStatus: p.number === 3 ? 'Client-polished' : 'Draft pending client review',
    subthemes: p.focus.slice(0, 4), approach: methods[i],
    milestones: ['Define research questions and an evaluation protocol.', 'Undertake the proposed investigation, subject to resources and relevant approvals.', 'Evaluate findings, limitations and potential societal relevance.'],
    outputs: [
      { type: 'Research protocol', title: 'Study design and evaluation framework', status: 'Planned', year: null },
      ...(p.flagshipTitle ? [{ type: 'Research communication', title: p.flagshipTitle, status: 'Proposed', year: null }] : []),
      { type: 'Educational playlist', title: p.playlist, status: 'Coming soon', year: null },
    ],
    relatedPillars: cluster.members.filter(n => n !== p.number),
  };
});
export type Pillar = (typeof pillars)[number];
export const pillarUrl = (p: Pillar) => url(`research/${p.slug}/`);
// "Global" is used only as stated ambition; display copy describes the framework plainly.
export const plain = (text: string) => text.replace(/\ba global interdisciplinary\b/g, 'an interdisciplinary').replace(/\bglobal research pillars?\b/g, m => m.replace('global ', ''));
export const seo = (key: string) => content.seo[key as keyof typeof content.seo];
export { content };
