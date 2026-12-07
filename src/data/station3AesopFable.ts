export interface Station3Statement {
  id: number;
  text: string;
  isTrue: boolean;
}

export const STATION3_SUBTITLE = 'Aiszóposz: A holló és a róka';

export const STATION3_OBSERVATION_PROMPT =
  'Figyeld meg, hogyan éri el a róka, hogy a holló kiejtse a csőréből az ennivalót!';

export const STATION3_INSTRUCTION =
  'Döntsd el, melyik állítás igaz és melyik hamis!';

export const STATION3_STATEMENTS: Station3Statement[] = [
  {id: 1, text: 'A cím megjelöli a két szereplőt.', isTrue: true},
  {id: 2, text: 'A holló a fára telepedett.', isTrue: true},
  {id: 3, text: 'A holló csőrében sajt volt.', isTrue: false},
  {id: 4, text: 'A róka nem látta a hollót.', isTrue: false},
  {id: 5, text: 'A róka dicsérte a hollót.', isTrue: true},
  {id: 6, text: 'A holló nagyot károgott.', isTrue: true},
  {id: 7, text: 'A holló megette a húst.', isTrue: false},
  {id: 8, text: 'A róka megszerezte a húst.', isTrue: true},
];
