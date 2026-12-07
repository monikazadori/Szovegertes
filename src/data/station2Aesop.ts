export type Station2Color = 'red' | 'green' | 'blue' | 'brown';

export interface Station2Phrase {
  index: number;
  text: string;
}

export interface Station2PencilQuestion {
  id: 'a' | 'b' | 'c' | 'd';
  color: Station2Color;
  colorLabel: string;
  question: string;
  expectedPhraseIndex: number;
}

export const STATION2_PHRASES: Station2Phrase[] = [
  {index: 0, text: 'Aiszóposz (Ezópusz)'},
  {index: 1, text: '2500 évvel ezelőtt'},
  {index: 2, text: 'élt'},
  {index: 3, text: 'görög'},
  {index: 4, text: 'író.'},
  {index: 5, text: 'Rövid tanító meséivel'},
  {index: 6, text: 'vált híressé.'},
  {index: 7, text: 'Meséinek szereplői elsősorban'},
  {index: 8, text: 'emberi tulajdonságokkal felruházott állatok.'},
  {index: 9, text: 'Később a meséihez'},
  {index: 10, text: 'egy-két mondatos tanulságot'},
  {index: 11, text: 'is írtak.'},
];

export const STATION2_QUESTIONS: Station2PencilQuestion[] = [
  {
    id: 'a',
    color: 'red',
    colorLabel: 'Piros ceruza',
    question: 'a) Mikor élt Aiszóposz?',
    expectedPhraseIndex: 1,
  },
  {
    id: 'b',
    color: 'green',
    colorLabel: 'Zöld ceruza',
    question: 'b) Mivel vált híressé?',
    expectedPhraseIndex: 5,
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
    expectedPhraseIndex: 8,
  },
];

export const STATION2_COLORS: Station2Color[] = ['red', 'green', 'blue', 'brown'];

export const STATION2_COLOR_STYLES: Record<
  Station2Color,
  {
    hex: string;
    highlightBg: string;
    underlineClass: string;
    activeBorder: string;
    activeBg: string;
    labelText: string;
  }
> = {
  red: {
    hex: '#C83737',
    highlightBg: 'bg-[#FDE2E2]',
    underlineClass: 'underline decoration-[#C83737] decoration-2 underline-offset-4',
    activeBorder: 'border-[#C83737] ring-2 ring-[#C83737]/25',
    activeBg: 'bg-[#FFF5F5]',
    labelText: 'text-[#A52828]',
  },
  green: {
    hex: '#1E7A45',
    highlightBg: 'bg-[#DCF3E4]',
    underlineClass: 'underline decoration-[#1E7A45] decoration-2 underline-offset-4',
    activeBorder: 'border-[#1E7A45] ring-2 ring-[#1E7A45]/25',
    activeBg: 'bg-[#F3FBF6]',
    labelText: 'text-[#186438]',
  },
  blue: {
    hex: '#1D6FB8',
    highlightBg: 'bg-[#DCEEFD]',
    underlineClass: 'underline decoration-[#1D6FB8] decoration-2 underline-offset-4',
    activeBorder: 'border-[#1D6FB8] ring-2 ring-[#1D6FB8]/25',
    activeBg: 'bg-[#F3F9FF]',
    labelText: 'text-[#175B98]',
  },
  brown: {
    hex: '#8B5228',
    highlightBg: 'bg-[#F3E5D4]',
    underlineClass: 'underline decoration-[#8B5228] decoration-2 underline-offset-4',
    activeBorder: 'border-[#8B5228] ring-2 ring-[#8B5228]/25',
    activeBg: 'bg-[#FCF7F1]',
    labelText: 'text-[#73421E]',
  },
};
