export type Station6Category = 'aesop' | 'both' | 'lafontaine';

export interface Station6Card {
  id: string;
  text: string;
  category: Station6Category;
}

export const STATION6_SUBTITLE = 'Két mese – hasonlóságok és különbségek';

export const STATION6_INSTRUCTION =
  'Válogasd szét a kártyákat! Melyik állítás melyik mesére igaz?';

export const STATION6_CARDS: Station6Card[] = [
  {id: 'a1', text: 'Prózai mese', category: 'aesop'},
  {id: 'a2', text: 'Hús', category: 'aesop'},
  {id: 'a3', text: 'A tanulság hangsúlyos', category: 'aesop'},
  {id: 'a4', text: 'A holló húst lopott.', category: 'aesop'},
  {id: 'b1', text: 'Holló és róka', category: 'both'},
  {id: 'b2', text: 'A róka hízeleg.', category: 'both'},
  {id: 'b3', text: 'A holló elveszíti az ételét.', category: 'both'},
  {id: 'b4', text: 'A holló egy fán ül.', category: 'both'},
  {id: 'l1', text: 'Verses mese', category: 'lafontaine'},
  {id: 'l2', text: 'Sajt', category: 'lafontaine'},
  {id: 'l3', text: 'A történet hangsúlyos', category: 'lafontaine'},
  {
    id: 'l4',
    text: 'A holló megfogadja, hogy nem hagyja magát becsapni.',
    category: 'lafontaine',
  },
];

export const STATION6_CARD_MAP: Record<string, Station6Card> = Object.fromEntries(
  STATION6_CARDS.map((card) => [card.id, card])
);

export const STATION6_CORRECT_MAP: Record<string, Station6Category> =
  Object.fromEntries(STATION6_CARDS.map((card) => [card.id, card.category]));

export function shuffleStation6Cards(): string[] {
  const ids = STATION6_CARDS.map((card) => card.id);
  do {
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
  } while (
    ids.slice(0, 4).every((id) => STATION6_CORRECT_MAP[id] === 'aesop') &&
    ids.slice(4, 8).every((id) => STATION6_CORRECT_MAP[id] === 'both')
  );
  return ids;
}
