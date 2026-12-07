import {
  STATION2_COLOR_STYLES,
  STATION2_COLORS,
  Station2Color,
} from './station2Aesop';

export type Station4Color = Station2Color;
export const STATION4_COLORS = STATION2_COLORS;
export const STATION4_COLOR_STYLES = STATION2_COLOR_STYLES;

export interface Station4Phrase {
  index: number;
  text: string;
}

export interface Station4PencilQuestion {
  id: 'a' | 'b' | 'c' | 'd';
  color: Station4Color;
  colorLabel: string;
  question: string;
  expectedPhraseIndex: number;
}

export const STATION4_PHRASES: Station4Phrase[] = [
  {index: 0, text: 'La Fontaine (ejtsd: lafonten)'},
  {index: 1, text: '400 évvel ezelőtt'},
  {index: 2, text: 'élt'},
  {index: 3, text: 'francia'},
  {index: 4, text: 'költő.'},
  {index: 5, text: 'Verses meséit'},
  {index: 6, text: 'Aiszóposz (Ezópusz) meséinek hatására'},
  {index: 7, text: 'írta.'},
  {index: 8, text: 'Műveiben szintén'},
  {index: 9, text: 'emberi tulajdonságokkal felruházott állatok'},
  {index: 10, text: 'szerepelnek.'},
  {index: 11, text: 'Míg Aiszóposz'},
  {index: 12, text: 'a tanulságra helyezte a hangsúlyt,'},
  {index: 13, text: 'addig La Fontaine verses meséiben'},
  {index: 14, text: 'elsősorban a történet válik fontossá.'},
];

export const STATION4_QUESTIONS: Station4PencilQuestion[] = [
  {
    id: 'a',
    color: 'red',
    colorLabel: 'Piros ceruza',
    question: 'a) Mikor élt La Fontaine?',
    expectedPhraseIndex: 1,
  },
  {
    id: 'b',
    color: 'green',
    colorLabel: 'Zöld ceruza',
    question: 'b) Kinek a hatására írt?',
    expectedPhraseIndex: 6,
  },
  {
    id: 'c',
    color: 'blue',
    colorLabel: 'Kék ceruza',
    question: 'c) Milyen származású?',
    expectedPhraseIndex: 3,
  },
  {
    id: 'd',
    color: 'brown',
    colorLabel: 'Barna ceruza',
    question: 'd) Kikről ír?',
    expectedPhraseIndex: 9,
  },
];
