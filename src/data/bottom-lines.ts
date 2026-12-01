// The bottom line: three lines at the top of each chapter, after Epoch AI and Ember
// (1 Dec 2026 site audit). Every line restates the chapter's own summary; no new facts.
// Update a chapter's lines whenever its summary changes.
export const BOTTOM_LINES: Record<string, string[]> = {
  'the-queue-not-the-chip': [
    'In Johor and Singapore, the right to draw grid power, not a supply of chips, decides who gets to build.',
    "Malaysia's data centres draw under a quarter of the grid power they have connected; Singapore turns most would-be builders away.",
    'Both governments now ration that right: Singapore since its 2019 pause, Malaysia since October 2026.',
  ],
  'america-rations-the-plug': [
    'America cannot build grid wires as fast as data centres ask for them, so its grids ration the connection instead.',
    'Most grids are writing a cheaper plug the grid may cut first, though no data centre yet runs on one.',
    'Signed gigawatts run far ahead of running ones: Dominion has about 54 gigawatts under contract and bills 4.8.',
  ],
  'the-equipment-queue': [
    'No AI data centre switches on without a transformer at the grid and switchgear inside its fence.',
    'Hitachi Energy, Siemens Energy and Eaton are building new factories, yet each carries more signed work than when the building began.',
    'The wait is being kept, not cleared: each adds floor space only as fast as orders justify.',
  ],
  'building-your-own-power': [
    'Campuses that cannot wait years for the grid are building their own gas power beside the building.',
    "That swaps the grid's queue for the turbine makers': at GE Vernova, six years of output and growing.",
    'The quicker machines, the gas pipes and the air permits all have queues of their own.',
  ],
  'solar-and-batteries': [
    'Solar and batteries are the fastest power America builds: about four fifths of everything planned for 2026.',
    'PJM counts tracking solar as 7 per cent of a firm megawatt and a four-hour battery as 57 per cent, and expects the battery share to fall.',
    'Speed of building is not the same as power at 3am.',
  ],
  'nuclear-for-ai': [
    'In America, nuclear power for AI arrives in the order of what each project already holds.',
    'Restarted and upgraded reactors have a licensed site, a place on the grid and ordinary fuel, so they deliver this decade.',
    'Most new reactors need a richer fuel made on one demonstration line, so they wait.',
  ],
  'microreactors': [
    'The first microreactors started working in test in 2026, and what paces them is the fuel, not the reactor.',
    'That fuel is made in hundreds of kilograms a year in America, not the tens of tonnes an industry would need.',
    'So the government hands out the fuel, and the first customer is the military, not the AI data centre.',
  ],
};
