import {StationId, StationMeta} from '../types/investigation';

export const ARTWORK_ASSETS = {
  heroScene: '/src/assets/images/hero_tree_scene_1796668808850.jpg',
  ravenMeat: '/src/assets/images/raven_with_meat_1796668809513.jpg',
  ravenCheese: '/src/assets/images/raven_with_cheese_1796668810479.jpg',
  fox: '/src/assets/images/clever_red_fox_1796668809759.jpg',
  aesopPortrait: '/src/assets/images/aesop_portrait_1796669458193.jpg',
  aesopTreeRavenMeatFox:
    '/src/assets/images/aesop_tree_raven_meat_fox_1796670185244.jpg',
  laFontainePortrait:
    '/src/assets/images/la_fontaine_portrait_1796670427998.jpg',
  lafontaineTreeRavenCheeseFox:
    '/src/assets/images/lafontaine_tree_raven_cheese_fox_1796670598484.jpg',
  foxAndRavenPair: '/src/assets/images/fox_and_raven_pair_1796670844876.jpg',
  questionMark: '/src/assets/images/watercolor_question_mark_1796671271392.jpg',
  celebrationScene:
    '/src/assets/images/celebration_storybook_scene_1796671557918.jpg',
  quillPen: '/src/assets/images/watercolor_quill_pen_1796671828501.jpg',
  openBook: '/src/assets/images/watercolor_open_book_1796671829902.jpg',
} as const;

export const STATIONS: StationMeta[] = [
  {
    id: 1,
    title: 'Szóvadászat – rokon értelmű szavak',
    artwork: 'fox',
    artworkAlt: 'Vörös róka a réten, felfelé tekintve',
    hasTask: true,
  },
  {
    id: 2,
    title: 'Utazás a múltba – Aiszóposz',
    artwork: 'raven_meat',
    artworkAlt: 'Fekete holló tölgyfaágon, csőrében egy darab hússal',
    hasTask: true,
  },
  {
    id: 3,
    title: 'A róka első próbája – a prózai mese',
    artwork: 'raven_meat',
    artworkAlt: 'Fekete holló tölgyfaágon, csőrében hússal',
    hasTask: true,
  },
  {
    id: 4,
    title: 'A költő nyomában – La Fontaine',
    artwork: 'raven_cheese',
    artworkAlt: 'Fekete holló tölgyfaágon, csőrében egy darab sajttal',
    hasTask: true,
  },
  {
    id: 5,
    title: 'A róka második próbája – a verses mese',
    artwork: 'raven_cheese',
    artworkAlt: 'Fekete holló tölgyfaágon, csőrében sajttal',
    hasTask: true,
  },
  {
    id: 6,
    title: 'Hús vagy sajt? – A két mese összehasonlítása',
    artwork: 'compare_ravens',
    artworkAlt: 'A két mese hollója: egyik csőrében hús, a másikéban sajt',
    hasTask: true,
  },
  {
    id: 7,
    title: 'A szereplők nyomában – tulajdonságok',
    artwork: 'fox',
    artworkAlt: 'Ravasz vörös róka a virágos réten',
    hasTask: true,
  },
  {
    id: 8,
    title: 'A bölcs holló – a mese tanulsága',
    artwork: 'hero_scene',
    artworkAlt: 'Nagy tölgyfa ágán ülő fekete holló, alatta figyelő vörös rókával',
    hasTask: true,
  },
];

export const STATION_IDS: StationId[] = [1, 2, 3, 4, 5, 6, 7, 8];

export function getStationById(id: StationId): StationMeta {
  return STATIONS.find((station) => station.id === id) ?? STATIONS[0];
}
