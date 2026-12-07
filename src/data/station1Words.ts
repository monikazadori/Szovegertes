export type Station1Category = 'ravasz' | 'egyugyu';

export interface Station1WordItem {
  word: string;
  category: Station1Category;
}

export interface GlossaryEntry {
  word: string;
  meaning: string;
}

export const STATION1_WORDS: Station1WordItem[] = [
  {word: 'oktondi', category: 'egyugyu'},
  {word: 'oktalan', category: 'egyugyu'},
  {word: 'esztelen', category: 'egyugyu'},
  {word: 'találékony', category: 'ravasz'},
  {word: 'buta', category: 'egyugyu'},
  {word: 'agyafúrt', category: 'ravasz'},
  {word: 'leleményes', category: 'ravasz'},
  {word: 'cseles', category: 'ravasz'},
  {word: 'balga', category: 'egyugyu'},
  {word: 'ötletes', category: 'ravasz'},
];

export const STATION1_CORRECT_MAP: Record<string, Station1Category> =
  STATION1_WORDS.reduce<Record<string, Station1Category>>((acc, item) => {
    acc[item.word] = item.category;
    return acc;
  }, {});

export const STATION1_GLOSSARY: GlossaryEntry[] = [
  {word: 'Oktondi', meaning: 'butácska, meggondolatlan.'},
  {word: 'Balga', meaning: 'oktalan, nem bölcs.'},
  {word: 'Agyafúrt', meaning: 'nagyon ravasz, furfangos.'},
  {word: 'Leleményes', meaning: 'ügyesen talál megoldást.'},
  {word: 'Hiú', meaning: 'túlságosan büszke önmagára vagy a külsejére.'},
  {word: 'Hiszékeny', meaning: 'könnyen elhiszi, amit mások mondanak neki.'},
  {word: 'Hízelgő', meaning: 'azért dicsér valakit, hogy elérjen nála valamit.'},
];

export function shuffleStation1Words(): string[] {
  const words = STATION1_WORDS.map((item) => item.word);
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  return words;
}
