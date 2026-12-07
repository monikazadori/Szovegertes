export interface Station8Option {
  id: 'a' | 'b' | 'c';
  text: string;
}

export interface Station8Question {
  id: number;
  question: string;
  options: Station8Option[];
  correctOptionId: 'a' | 'b' | 'c';
}

export const STATION8_SUBTITLE = 'Mit tanultunk a két meséből?';

export const STATION8_INSTRUCTION =
  'Gondolkodj, és válaszd ki a helyes válaszokat!';

export const STATION8_ORAL_QUESTION =
  'Mi a különbség az őszinte dicséret és a hízelgés között?';

export const STATION8_QUESTIONS: Station8Question[] = [
  {
    id: 1,
    question: '1. Mi a két mese közös tanulsága?',
    options: [
      {id: 'a', text: 'Mindig higgyünk annak, aki dicsér minket!'},
      {id: 'b', text: 'Ne higgyünk el minden hízelgő szót!'},
      {id: 'c', text: 'Aki szépen énekel, az mindenkinél okosabb.'},
    ],
    correctOptionId: 'b',
  },
  {
    id: 2,
    question: '2. Miért dicsérte a róka a hollót?',
    options: [
      {id: 'a', text: 'Mert szerette volna megszerezni az ennivalóját.'},
      {id: 'b', text: 'Mert a barátja szeretett volna lenni.'},
      {id: 'c', text: 'Mert nagyon tetszett neki a hangja.'},
    ],
    correctOptionId: 'a',
  },
  {
    id: 3,
    question:
      '3. Egy társad azért dicsér, hogy neki add a kedvenc játékodat. Mit teszel?',
    options: [
      {id: 'a', text: 'Azonnal nekiadom.'},
      {id: 'b', text: 'Összeveszem vele.'},
      {id: 'c', text: 'Átgondolom, miért dicsér, és magam döntök.'},
    ],
    correctOptionId: 'c',
  },
];
