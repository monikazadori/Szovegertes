export interface Station5EventCard {
  id: number;
  text: string;
}

export const STATION5_SUBTITLE = 'La Fontaine: A holló és a róka';

export const STATION5_OBSERVATION_PROMPT =
  'Figyeld meg, hogyan szerzi meg a róka a sajtot, és mit fogad meg a holló a történet végén!';

export const STATION5_TASK_TITLE = 'Mi történt előbb?';

export const STATION5_INSTRUCTION = 'Állítsd időrendbe a mese eseményeit!';

export const STATION5_EVENTS: Station5EventCard[] = [
  {id: 1, text: 'A holló sajttal a csőrében ül a fatetőn.'},
  {id: 2, text: 'A rókát odacsalja a sajt illata.'},
  {id: 3, text: 'A róka hízelegni kezd a hollónak.'},
  {id: 4, text: 'A holló kitátja a csőrét, és leejti a sajtot.'},
  {id: 5, text: 'A róka felveszi és megeszi a sajtot.'},
  {id: 6, text: 'A holló megfogadja, hogy többé nem hagyja magát becsapni.'},
];

export function shuffleStation5Events(): number[] {
  const ids = STATION5_EVENTS.map((e) => e.id);
  do {
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
  } while (ids.every((id, idx) => id === idx + 1));
  return ids;
}
