export type Station7Category = 'hollo' | 'roka' | 'egyik_sem';

export interface Station7TraitCard {
  id: string;
  text: string;
  category: Station7Category;
}

export const STATION7_INSTRUCTION =
  'Milyen a holló? Milyen a róka? Válogasd szét a szereplők tulajdonságait!';

export const STATION7_DISCUSSION_QUESTIONS = [
  'Miért tudta becsapni a róka a hollót?',
  'Te mit tettél volna a holló helyében?',
] as const;

export const STATION7_TRAITS: Station7TraitCard[] = [
  {id: 'h1', text: 'hiú', category: 'hollo'},
  {id: 'h2', text: 'hiszékeny', category: 'hollo'},
  {id: 'h3', text: 'dicsekvő', category: 'hollo'},
  {id: 'h4', text: 'meggondolatlan', category: 'hollo'},
  {id: 'r1', text: 'ravasz', category: 'roka'},
  {id: 'r2', text: 'furfangos', category: 'roka'},
  {id: 'r3', text: 'hízelgő', category: 'roka'},
  {id: 'r4', text: 'leleményes', category: 'roka'},
  {id: 'e1', text: 'őszinte', category: 'egyik_sem'},
  {id: 'e2', text: 'szerény', category: 'egyik_sem'},
];

export const STATION7_TRAIT_MAP: Record<string, Station7TraitCard> =
  Object.fromEntries(STATION7_TRAITS.map((trait) => [trait.id, trait]));

export const STATION7_CORRECT_MAP: Record<string, Station7Category> =
  Object.fromEntries(
    STATION7_TRAITS.map((trait) => [trait.id, trait.category])
  );

export function shuffleStation7Traits(): string[] {
  const ids = STATION7_TRAITS.map((trait) => trait.id);
  do {
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
  } while (
    ids.slice(0, 4).every((id) => STATION7_CORRECT_MAP[id] === 'hollo') &&
    ids.slice(4, 8).every((id) => STATION7_CORRECT_MAP[id] === 'roka')
  );
  return ids;
}
