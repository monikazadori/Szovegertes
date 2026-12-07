import {useCallback, useEffect, useState} from 'react';
import {
  shuffleStation1Words,
  STATION1_CORRECT_MAP,
  STATION1_WORDS,
  Station1Category,
} from '../data/station1Words';
import {
  STATION2_COLORS,
  STATION2_PHRASES,
  STATION2_QUESTIONS,
  Station2Color,
} from '../data/station2Aesop';
import {STATION3_STATEMENTS} from '../data/station3AesopFable';
import {
  STATION4_COLORS,
  STATION4_PHRASES,
  STATION4_QUESTIONS,
  Station4Color,
} from '../data/station4LaFontaine';
import {
  shuffleStation5Events,
  STATION5_EVENTS,
} from '../data/station5LaFontaineFable';
import {
  shuffleStation6Cards,
  STATION6_CARDS,
  STATION6_CORRECT_MAP,
  Station6Category,
} from '../data/station6Comparison';
import {
  shuffleStation7Traits,
  STATION7_CORRECT_MAP,
  STATION7_TRAITS,
  Station7Category,
} from '../data/station7Traits';
import {STATION8_QUESTIONS} from '../data/station8Moral';
import {EXTRA_SPINE_LETTERS} from '../data/extraPoem';
import {getStationById, STATION_IDS} from '../data/stations';
import {
  ActiveView,
  ExtraPoemRow,
  InvestigationState,
  ItemEvaluation,
  StationId,
  StationProgress,
} from '../types/investigation';

const STORAGE_KEY = 'ravasz-roka-nyomaban-v1';
const STATE_VERSION = 1;

function createStation1InitialAnswers(): Record<string, unknown> {
  return {
    order: shuffleStation1Words(),
    placements: {},
  };
}

function createStation2InitialAnswers(): Record<string, unknown> {
  return {
    selectedPhrases: {},
  };
}

function createStation3InitialAnswers(): Record<string, unknown> {
  return {
    choices: {},
  };
}

function createStation4InitialAnswers(): Record<string, unknown> {
  return {
    selectedPhrases: {},
  };
}

function createStation5InitialAnswers(): Record<string, unknown> {
  return {
    order: shuffleStation5Events(),
    slots: [null, null, null, null, null, null],
  };
}

function createStation6InitialAnswers(): Record<string, unknown> {
  return {
    order: shuffleStation6Cards(),
    placements: {},
  };
}

function createStation7InitialAnswers(): Record<string, unknown> {
  return {
    order: shuffleStation7Traits(),
    placements: {},
  };
}

function createStation8InitialAnswers(): Record<string, unknown> {
  return {
    choices: {},
  };
}

function createEmptyStationProgress(id: StationId): StationProgress {
  return {
    visited: false,
    checkStatus: 'idle',
    feedbackMessage: null,
    answers:
      id === 1
        ? createStation1InitialAnswers()
        : id === 2
        ? createStation2InitialAnswers()
        : id === 3
        ? createStation3InitialAnswers()
        : id === 4
        ? createStation4InitialAnswers()
        : id === 5
        ? createStation5InitialAnswers()
        : id === 6
        ? createStation6InitialAnswers()
        : id === 7
        ? createStation7InitialAnswers()
        : id === 8
        ? createStation8InitialAnswers()
        : {},
    itemResults: {},
  };
}

function createInitialExtraPoem(): ExtraPoemRow[] {
  return EXTRA_SPINE_LETTERS.map(() => ({left: '', right: ''}));
}

function createInitialState(): InvestigationState {
  const stations = {} as Record<StationId, StationProgress>;
  for (const id of STATION_IDS) {
    stations[id] = createEmptyStationProgress(id);
  }
  return {
    version: STATE_VERSION,
    currentView: 'home',
    stations,
    extraPoem: createInitialExtraPoem(),
  };
}

function isValidStationId(value: unknown): value is StationId {
  return typeof value === 'number' && STATION_IDS.includes(value as StationId);
}

function sanitizeStation1Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const expectedWords = new Set(STATION1_WORDS.map((w) => w.word));
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  let order: string[] = [];
  if (
    Array.isArray(rawObj.order) &&
    rawObj.order.length === STATION1_WORDS.length &&
    rawObj.order.every(
      (item): item is string =>
        typeof item === 'string' && expectedWords.has(item)
    )
  ) {
    order = rawObj.order;
  } else {
    order = shuffleStation1Words();
  }

  const placements: Record<string, Station1Category> = {};
  if (rawObj.placements && typeof rawObj.placements === 'object') {
    for (const [word, cat] of Object.entries(
      rawObj.placements as Record<string, unknown>
    )) {
      if (
        expectedWords.has(word) &&
        (cat === 'ravasz' || cat === 'egyugyu')
      ) {
        placements[word] = cat;
      }
    }
  }

  return {
    ...rawObj,
    order,
    placements,
  };
}

function sanitizeStation2Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  const selectedPhrases: Partial<Record<Station2Color, number>> = {};
  const maxIdx = STATION2_PHRASES.length - 1;

  if (rawObj.selectedPhrases && typeof rawObj.selectedPhrases === 'object') {
    const rawMap = rawObj.selectedPhrases as Record<string, unknown>;
    for (const color of STATION2_COLORS) {
      const val = rawMap[color];
      if (
        typeof val === 'number' &&
        Number.isInteger(val) &&
        val >= 0 &&
        val <= maxIdx
      ) {
        selectedPhrases[color] = val;
      }
    }
  }

  return {
    ...rawObj,
    selectedPhrases,
  };
}

function sanitizeStation3Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  const choices: Record<string, boolean> = {};
  const validIds = new Set(STATION3_STATEMENTS.map((s) => String(s.id)));

  if (rawObj.choices && typeof rawObj.choices === 'object') {
    for (const [key, val] of Object.entries(
      rawObj.choices as Record<string, unknown>
    )) {
      if (validIds.has(key) && typeof val === 'boolean') {
        choices[key] = val;
      }
    }
  }

  return {
    ...rawObj,
    choices,
  };
}

function sanitizeStation4Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  const selectedPhrases: Partial<Record<Station4Color, number>> = {};
  const maxIdx = STATION4_PHRASES.length - 1;

  if (rawObj.selectedPhrases && typeof rawObj.selectedPhrases === 'object') {
    const rawMap = rawObj.selectedPhrases as Record<string, unknown>;
    for (const color of STATION4_COLORS) {
      const val = rawMap[color];
      if (
        typeof val === 'number' &&
        Number.isInteger(val) &&
        val >= 0 &&
        val <= maxIdx
      ) {
        selectedPhrases[color] = val;
      }
    }
  }

  return {
    ...rawObj,
    selectedPhrases,
  };
}

function sanitizeStation5Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  const validIds = new Set(STATION5_EVENTS.map((e) => e.id));
  let order: number[] = [];

  if (
    Array.isArray(rawObj.order) &&
    rawObj.order.length === STATION5_EVENTS.length &&
    new Set(rawObj.order).size === STATION5_EVENTS.length &&
    rawObj.order.every(
      (id): id is number => typeof id === 'number' && validIds.has(id)
    )
  ) {
    order = rawObj.order;
  } else {
    order = shuffleStation5Events();
  }

  const slots: (number | null)[] = [null, null, null, null, null, null];
  const seen = new Set<number>();
  if (Array.isArray(rawObj.slots) && rawObj.slots.length === STATION5_EVENTS.length) {
    for (let i = 0; i < STATION5_EVENTS.length; i++) {
      const val = rawObj.slots[i];
      if (typeof val === 'number' && validIds.has(val) && !seen.has(val)) {
        slots[i] = val;
        seen.add(val);
      }
    }
  }

  return {
    ...rawObj,
    order,
    slots,
  };
}

function sanitizeStation6Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const expectedIds = new Set(STATION6_CARDS.map((c) => c.id));
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  let order: string[] = [];
  if (
    Array.isArray(rawObj.order) &&
    rawObj.order.length === STATION6_CARDS.length &&
    new Set(rawObj.order).size === STATION6_CARDS.length &&
    rawObj.order.every(
      (item): item is string =>
        typeof item === 'string' && expectedIds.has(item)
    )
  ) {
    order = rawObj.order;
  } else {
    order = shuffleStation6Cards();
  }

  const placements: Record<string, Station6Category> = {};
  if (rawObj.placements && typeof rawObj.placements === 'object') {
    for (const [cardId, cat] of Object.entries(
      rawObj.placements as Record<string, unknown>
    )) {
      if (
        expectedIds.has(cardId) &&
        (cat === 'aesop' || cat === 'both' || cat === 'lafontaine')
      ) {
        placements[cardId] = cat;
      }
    }
  }

  return {
    ...rawObj,
    order,
    placements,
  };
}

function sanitizeStation7Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const expectedIds = new Set(STATION7_TRAITS.map((t) => t.id));
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  let order: string[] = [];
  if (
    Array.isArray(rawObj.order) &&
    rawObj.order.length === STATION7_TRAITS.length &&
    new Set(rawObj.order).size === STATION7_TRAITS.length &&
    rawObj.order.every(
      (item): item is string =>
        typeof item === 'string' && expectedIds.has(item)
    )
  ) {
    order = rawObj.order;
  } else {
    order = shuffleStation7Traits();
  }

  const placements: Record<string, Station7Category> = {};
  if (rawObj.placements && typeof rawObj.placements === 'object') {
    for (const [traitId, cat] of Object.entries(
      rawObj.placements as Record<string, unknown>
    )) {
      if (
        expectedIds.has(traitId) &&
        (cat === 'hollo' || cat === 'roka' || cat === 'egyik_sem')
      ) {
        placements[traitId] = cat;
      }
    }
  }

  return {
    ...rawObj,
    order,
    placements,
  };
}

function sanitizeStation8Answers(
  rawAnswers: unknown
): Record<string, unknown> {
  const rawObj =
    rawAnswers && typeof rawAnswers === 'object'
      ? (rawAnswers as Record<string, unknown>)
      : {};

  const choices: Record<string, 'a' | 'b' | 'c'> = {};
  const validIds = new Set(STATION8_QUESTIONS.map((q) => String(q.id)));

  if (rawObj.choices && typeof rawObj.choices === 'object') {
    for (const [key, val] of Object.entries(
      rawObj.choices as Record<string, unknown>
    )) {
      if (
        validIds.has(key) &&
        (val === 'a' || val === 'b' || val === 'c')
      ) {
        choices[key] = val;
      }
    }
  }

  return {
    ...rawObj,
    choices,
  };
}

function sanitizeExtraPoem(raw: unknown): ExtraPoemRow[] {
  const rows = createInitialExtraPoem();
  if (!Array.isArray(raw)) {
    return rows;
  }
  for (let i = 0; i < EXTRA_SPINE_LETTERS.length; i++) {
    const item = raw[i];
    if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      rows[i] = {
        left: typeof obj.left === 'string' ? obj.left : '',
        right: typeof obj.right === 'string' ? obj.right : '',
      };
    }
  }
  return rows;
}

function loadSavedState(): InvestigationState {
  const fallback = createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw) as Partial<InvestigationState>;
    if (!parsed || parsed.version !== STATE_VERSION) {
      return fallback;
    }

    const currentView: ActiveView =
      parsed.currentView === 'home' ||
      parsed.currentView === 'celebration' ||
      parsed.currentView === 'extra' ||
      isValidStationId(parsed.currentView)
        ? parsed.currentView
        : 'home';

    const stations = {} as Record<StationId, StationProgress>;
    for (const id of STATION_IDS) {
      const savedStation = parsed.stations?.[id];
      const answers =
        id === 1
          ? sanitizeStation1Answers(savedStation?.answers)
          : id === 2
          ? sanitizeStation2Answers(savedStation?.answers)
          : id === 3
          ? sanitizeStation3Answers(savedStation?.answers)
          : id === 4
          ? sanitizeStation4Answers(savedStation?.answers)
          : id === 5
          ? sanitizeStation5Answers(savedStation?.answers)
          : id === 6
          ? sanitizeStation6Answers(savedStation?.answers)
          : id === 7
          ? sanitizeStation7Answers(savedStation?.answers)
          : id === 8
          ? sanitizeStation8Answers(savedStation?.answers)
          : savedStation?.answers && typeof savedStation.answers === 'object'
          ? savedStation.answers
          : {};

      stations[id] = {
        visited: Boolean(savedStation?.visited) || currentView === id,
        checkStatus:
          savedStation?.checkStatus === 'correct' ||
          savedStation?.checkStatus === 'needs_fix' ||
          savedStation?.checkStatus === 'pending_task'
            ? savedStation.checkStatus
            : 'idle',
        feedbackMessage:
          typeof savedStation?.feedbackMessage === 'string'
            ? savedStation.feedbackMessage
            : null,
        answers,
        itemResults:
          savedStation?.itemResults &&
          typeof savedStation.itemResults === 'object'
            ? savedStation.itemResults
            : {},
      };
    }

    return {
      version: STATE_VERSION,
      currentView,
      stations,
      extraPoem: sanitizeExtraPoem(parsed.extraPoem),
    };
  } catch {
    return fallback;
  }
}

export function useInvestigationState() {
  const [state, setState] = useState<InvestigationState>(() => loadSavedState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }, [state]);

  const goToHome = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentView: 'home',
    }));
  }, []);

  const goToStation = useCallback((stationId: StationId) => {
    setState((prev) => ({
      ...prev,
      currentView: stationId,
      stations: {
        ...prev.stations,
        [stationId]: {
          ...prev.stations[stationId],
          visited: true,
        },
      },
    }));
  }, []);

  const goToCelebration = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentView: 'celebration',
    }));
  }, []);

  const goToExtraQuest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentView: 'extra',
    }));
  }, []);

  const goBack = useCallback(() => {
    setState((prev) => {
      if (prev.currentView === 'home') {
        return prev;
      }
      if (prev.currentView === 'celebration' || prev.currentView === 'extra') {
        return {
          ...prev,
          currentView: 8,
          stations: {
            ...prev.stations,
            8: {
              ...prev.stations[8],
              visited: true,
            },
          },
        };
      }
      if (prev.currentView === 1) {
        return {
          ...prev,
          currentView: 'home',
        };
      }
      const prevId = (prev.currentView - 1) as StationId;
      return {
        ...prev,
        currentView: prevId,
        stations: {
          ...prev.stations,
          [prevId]: {
            ...prev.stations[prevId],
            visited: true,
          },
        },
      };
    });
  }, []);

  const goNext = useCallback(() => {
    setState((prev) => {
      if (prev.currentView === 'celebration' || prev.currentView === 'extra') {
        return prev;
      }
      if (prev.currentView === 'home') {
        return {
          ...prev,
          currentView: 1,
          stations: {
            ...prev.stations,
            1: {
              ...prev.stations[1],
              visited: true,
            },
          },
        };
      }
      if (prev.currentView === 8) {
        return {
          ...prev,
          currentView: 'celebration',
        };
      }
      const nextId = (prev.currentView + 1) as StationId;
      return {
        ...prev,
        currentView: nextId,
        stations: {
          ...prev.stations,
          [nextId]: {
            ...prev.stations[nextId],
            visited: true,
          },
        },
      };
    });
  }, []);

  const updateStationAnswers = useCallback(
    (stationId: StationId, patch: Record<string, unknown>) => {
      setState((prev) => {
        const current = prev.stations[stationId];
        return {
          ...prev,
          stations: {
            ...prev.stations,
            [stationId]: {
              ...current,
              visited: true,
              checkStatus:
                current.checkStatus === 'needs_fix' ? 'idle' : current.checkStatus,
              feedbackMessage:
                current.checkStatus === 'needs_fix'
                  ? null
                  : current.feedbackMessage,
              answers: {
                ...current.answers,
                ...patch,
              },
            },
          },
        };
      });
    },
    []
  );

  const placeStation1Word = useCallback(
    (word: string, target: Station1Category | null) => {
      setState((prev) => {
        const current = prev.stations[1];
        // Correctly verified cards stay locked so only wrong or unplaced cards need fixing
        if (current.itemResults[word] === 'correct') {
          return prev;
        }

        const existingPlacements =
          (current.answers.placements as Record<string, Station1Category>) ?? {};
        const nextPlacements = {...existingPlacements};
        if (target === null) {
          delete nextPlacements[word];
        } else {
          nextPlacements[word] = target;
        }

        const nextItemResults = {...current.itemResults};
        delete nextItemResults[word];

        return {
          ...prev,
          stations: {
            ...prev.stations,
            1: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                placements: nextPlacements,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const selectStation2Phrase = useCallback(
    (color: Station2Color, phraseIndex: number) => {
      setState((prev) => {
        const current = prev.stations[2];
        // Correctly verified questions stay locked
        if (current.itemResults[color] === 'correct') {
          return prev;
        }

        const existing =
          (current.answers.selectedPhrases as Partial<
            Record<Station2Color, number>
          >) ?? {};

        // Do not overwrite a phrase that belongs to another already-locked correct pencil
        for (const otherColor of STATION2_COLORS) {
          if (
            otherColor !== color &&
            current.itemResults[otherColor] === 'correct' &&
            existing[otherColor] === phraseIndex
          ) {
            return prev;
          }
        }

        const nextSelectedPhrases = {...existing};
        const nextItemResults = {...current.itemResults};

        if (nextSelectedPhrases[color] === phraseIndex) {
          delete nextSelectedPhrases[color];
        } else {
          // One phrase per pencil; replace previous phrase for this pencil automatically
          nextSelectedPhrases[color] = phraseIndex;

          // If another non-locked pencil had this phrase, clear it from that pencil cleanly
          for (const otherColor of STATION2_COLORS) {
            if (
              otherColor !== color &&
              nextSelectedPhrases[otherColor] === phraseIndex
            ) {
              delete nextSelectedPhrases[otherColor];
              if (nextItemResults[otherColor] === 'needs_fix') {
                delete nextItemResults[otherColor];
              }
            }
          }
        }

        if (nextItemResults[color] === 'needs_fix') {
          delete nextItemResults[color];
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            2: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                selectedPhrases: nextSelectedPhrases,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const selectStation3Choice = useCallback(
    (statementId: number, value: boolean) => {
      setState((prev) => {
        const current = prev.stations[3];
        const key = String(statementId);

        // Correctly verified statements stay locked so only wrong/unanswered ones need fixing
        if (current.itemResults[key] === 'correct') {
          return prev;
        }

        const existingChoices =
          (current.answers.choices as Record<string, boolean>) ?? {};
        const nextChoices = {
          ...existingChoices,
          [key]: value,
        };

        const nextItemResults = {...current.itemResults};
        if (nextItemResults[key] === 'needs_fix') {
          delete nextItemResults[key];
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            3: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                choices: nextChoices,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const selectStation4Phrase = useCallback(
    (color: Station4Color, phraseIndex: number) => {
      setState((prev) => {
        const current = prev.stations[4];
        if (current.itemResults[color] === 'correct') {
          return prev;
        }

        const existing =
          (current.answers.selectedPhrases as Partial<
            Record<Station4Color, number>
          >) ?? {};

        for (const otherColor of STATION4_COLORS) {
          if (
            otherColor !== color &&
            current.itemResults[otherColor] === 'correct' &&
            existing[otherColor] === phraseIndex
          ) {
            return prev;
          }
        }

        const nextSelectedPhrases = {...existing};
        const nextItemResults = {...current.itemResults};

        if (nextSelectedPhrases[color] === phraseIndex) {
          delete nextSelectedPhrases[color];
        } else {
          nextSelectedPhrases[color] = phraseIndex;

          for (const otherColor of STATION4_COLORS) {
            if (
              otherColor !== color &&
              nextSelectedPhrases[otherColor] === phraseIndex
            ) {
              delete nextSelectedPhrases[otherColor];
              if (nextItemResults[otherColor] === 'needs_fix') {
                delete nextItemResults[otherColor];
              }
            }
          }
        }

        if (nextItemResults[color] === 'needs_fix') {
          delete nextItemResults[color];
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            4: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                selectedPhrases: nextSelectedPhrases,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const placeStation5Event = useCallback(
    (eventId: number, targetSlotIndex: number | null) => {
      setState((prev) => {
        const current = prev.stations[5];
        const existingSlots = Array.isArray(current.answers.slots)
          ? [...(current.answers.slots as (number | null)[])]
          : [null, null, null, null, null, null];

        const sourceSlotIndex = existingSlots.indexOf(eventId);

        // Locked correct slots cannot be moved or overwritten
        if (
          sourceSlotIndex !== -1 &&
          current.itemResults[String(sourceSlotIndex)] === 'correct'
        ) {
          return prev;
        }
        if (
          targetSlotIndex !== null &&
          current.itemResults[String(targetSlotIndex)] === 'correct'
        ) {
          return prev;
        }

        const nextSlots = [...existingSlots];
        const nextItemResults = {...current.itemResults};

        if (targetSlotIndex === null) {
          if (sourceSlotIndex !== -1) {
            nextSlots[sourceSlotIndex] = null;
            if (nextItemResults[String(sourceSlotIndex)] === 'needs_fix') {
              delete nextItemResults[String(sourceSlotIndex)];
            }
          }
        } else {
          if (sourceSlotIndex === targetSlotIndex) {
            return prev;
          }
          const displacedEventId = nextSlots[targetSlotIndex];
          nextSlots[targetSlotIndex] = eventId;

          if (sourceSlotIndex !== -1) {
            nextSlots[sourceSlotIndex] = displacedEventId ?? null;
            if (nextItemResults[String(sourceSlotIndex)] === 'needs_fix') {
              delete nextItemResults[String(sourceSlotIndex)];
            }
          }

          if (nextItemResults[String(targetSlotIndex)] === 'needs_fix') {
            delete nextItemResults[String(targetSlotIndex)];
          }
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            5: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                slots: nextSlots,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const placeStation6Card = useCallback(
    (cardId: string, target: Station6Category | null) => {
      setState((prev) => {
        const current = prev.stations[6];
        if (current.itemResults[cardId] === 'correct') {
          return prev;
        }

        const existingPlacements =
          (current.answers.placements as Record<string, Station6Category>) ??
          {};
        const nextPlacements = {...existingPlacements};
        if (target === null) {
          delete nextPlacements[cardId];
        } else {
          nextPlacements[cardId] = target;
        }

        const nextItemResults = {...current.itemResults};
        delete nextItemResults[cardId];

        return {
          ...prev,
          stations: {
            ...prev.stations,
            6: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                placements: nextPlacements,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const placeStation7Trait = useCallback(
    (traitId: string, target: Station7Category | null) => {
      setState((prev) => {
        const current = prev.stations[7];
        if (current.itemResults[traitId] === 'correct') {
          return prev;
        }

        const existingPlacements =
          (current.answers.placements as Record<string, Station7Category>) ??
          {};
        const nextPlacements = {...existingPlacements};
        if (target === null) {
          delete nextPlacements[traitId];
        } else {
          nextPlacements[traitId] = target;
        }

        const nextItemResults = {...current.itemResults};
        delete nextItemResults[traitId];

        return {
          ...prev,
          stations: {
            ...prev.stations,
            7: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                placements: nextPlacements,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const selectStation8Choice = useCallback(
    (questionId: number, optionId: 'a' | 'b' | 'c') => {
      setState((prev) => {
        const current = prev.stations[8];
        const key = String(questionId);

        if (current.itemResults[key] === 'correct') {
          return prev;
        }

        const existingChoices =
          (current.answers.choices as Record<string, 'a' | 'b' | 'c'>) ?? {};
        const nextChoices = {
          ...existingChoices,
          [key]: optionId,
        };

        const nextItemResults = {...current.itemResults};
        if (nextItemResults[key] === 'needs_fix') {
          delete nextItemResults[key];
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            8: {
              ...current,
              visited: true,
              checkStatus: 'idle',
              feedbackMessage: null,
              answers: {
                ...current.answers,
                choices: nextChoices,
              },
              itemResults: nextItemResults,
            },
          },
        };
      });
    },
    []
  );

  const checkStation = useCallback((stationId: StationId) => {
    const meta = getStationById(stationId);
    setState((prev) => {
      const current = prev.stations[stationId];

      if (stationId === 1) {
        const placements =
          (current.answers.placements as Record<string, Station1Category>) ?? {};
        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let wrongCount = 0;

        for (const item of STATION1_WORDS) {
          const placedCategory = placements[item.word];
          if (placedCategory) {
            if (placedCategory === STATION1_CORRECT_MAP[item.word]) {
              nextItemResults[item.word] = 'correct';
              correctCount++;
            } else {
              nextItemResults[item.word] = 'needs_fix';
              wrongCount++;
            }
          }
        }

        const totalWords = STATION1_WORDS.length;
        const placedCount = Object.keys(placements).length;

        if (correctCount === totalWords) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              1: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage:
                  'Ügyes meseértő nyomozók vagytok! Minden szót a megfelelő helyre tettetek!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        let feedbackMessage = 'Javítsd a pirossal jelölt szavakat!';
        if (placedCount === 0) {
          feedbackMessage =
            'Először helyezd el a szókártyákat a két gyűjtőterület egyikére!';
        } else if (placedCount < totalWords && wrongCount === 0) {
          feedbackMessage =
            'Szép kezdés! Helyezd el a többi szókártyát is, majd ellenőrizd újra!';
        } else if (placedCount < totalWords && wrongCount > 0) {
          feedbackMessage =
            'Helyezd el a maradék szavakat is, és javítsd a pirossal jelölt kártyákat!';
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            1: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (stationId === 2) {
        const selectedPhrases =
          (current.answers.selectedPhrases as Partial<
            Record<Station2Color, number>
          >) ?? {};

        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let unansweredCount = 0;

        for (const q of STATION2_QUESTIONS) {
          const chosenIdx = selectedPhrases[q.color];
          if (chosenIdx === undefined) {
            unansweredCount++;
            nextItemResults[q.color] = 'needs_fix';
          } else if (chosenIdx === q.expectedPhraseIndex) {
            nextItemResults[q.color] = 'correct';
            correctCount++;
          } else {
            nextItemResults[q.color] = 'needs_fix';
          }
        }

        if (correctCount === STATION2_QUESTIONS.length) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              2: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage: 'Remek munka! Már ismeritek Aiszóposzt!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        const feedbackMessage =
          unansweredCount === STATION2_QUESTIONS.length
            ? 'Válassz ki egy színes ceruzát, majd kattints a szöveg megfelelő részére!'
            : unansweredCount > 0
            ? 'Jelöld meg a hiányzó válaszokat, és javítsd a pirossal jelölt kérdéseket!'
            : 'Javítsd a pirossal jelölt kérdések válaszait!';

        return {
          ...prev,
          stations: {
            ...prev.stations,
            2: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (stationId === 3) {
        const choices =
          (current.answers.choices as Record<string, boolean>) ?? {};

        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let unansweredCount = 0;

        for (const s of STATION3_STATEMENTS) {
          const key = String(s.id);
          const chosen = choices[key];
          if (typeof chosen !== 'boolean') {
            unansweredCount++;
            nextItemResults[key] = 'needs_fix';
          } else if (chosen === s.isTrue) {
            nextItemResults[key] = 'correct';
            correctCount++;
          } else {
            nextItemResults[key] = 'needs_fix';
          }
        }

        if (correctCount === STATION3_STATEMENTS.length) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              3: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage:
                  'Kiváló munka! A ravasz róka egyetlen trükkje sem kerülte el a figyelmeteket!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        const feedbackMessage =
          unansweredCount === STATION3_STATEMENTS.length
            ? 'Döntsd el minden állításról, hogy igaz vagy hamis!'
            : unansweredCount > 0
            ? 'Válaszolj a hiányzó állításokra, és javítsd a pirossal jelölteket!'
            : 'Javítsd a pirossal jelölt állításokat!';

        return {
          ...prev,
          stations: {
            ...prev.stations,
            3: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (stationId === 4) {
        const selectedPhrases =
          (current.answers.selectedPhrases as Partial<
            Record<Station4Color, number>
          >) ?? {};

        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let unansweredCount = 0;

        for (const q of STATION4_QUESTIONS) {
          const chosenIdx = selectedPhrases[q.color];
          if (chosenIdx === undefined) {
            unansweredCount++;
            nextItemResults[q.color] = 'needs_fix';
          } else if (chosenIdx === q.expectedPhraseIndex) {
            nextItemResults[q.color] = 'correct';
            correctCount++;
          } else {
            nextItemResults[q.color] = 'needs_fix';
          }
        }

        if (correctCount === STATION4_QUESTIONS.length) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              4: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage: 'Remek munka! Már La Fontaine-t is ismeritek!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        const feedbackMessage =
          unansweredCount === STATION4_QUESTIONS.length
            ? 'Válassz ki egy színes ceruzát, majd kattints a szöveg megfelelő részére!'
            : unansweredCount > 0
            ? 'Jelöld meg a hiányzó válaszokat, és javítsd a pirossal jelölt kérdéseket!'
            : 'Javítsd a pirossal jelölt kérdések válaszait!';

        return {
          ...prev,
          stations: {
            ...prev.stations,
            4: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (stationId === 5) {
        const slots = Array.isArray(current.answers.slots)
          ? (current.answers.slots as (number | null)[])
          : [null, null, null, null, null, null];

        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let emptyCount = 0;

        for (let slotIdx = 0; slotIdx < STATION5_EVENTS.length; slotIdx++) {
          const placedEventId = slots[slotIdx];
          const expectedEventId = slotIdx + 1;
          const key = String(slotIdx);

          if (placedEventId === null || placedEventId === undefined) {
            emptyCount++;
            nextItemResults[key] = 'needs_fix';
          } else if (placedEventId === expectedEventId) {
            nextItemResults[key] = 'correct';
            correctCount++;
          } else {
            nextItemResults[key] = 'needs_fix';
          }
        }

        if (correctCount === STATION5_EVENTS.length) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              5: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage:
                  'Nagyszerű! Pontosan emlékeztek a mese eseményeire!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        const feedbackMessage =
          emptyCount === STATION5_EVENTS.length
            ? 'Helyezd el a mondatkártyákat a számozott helyekre!'
            : emptyCount > 0
            ? 'Töltsd ki az üres helyeket, és javítsd a pirossal jelölt sorrendet!'
            : 'Javítsd a pirossal jelölt mondatok sorrendjét! A jó helyen lévők megmaradtak.';

        return {
          ...prev,
          stations: {
            ...prev.stations,
            5: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (stationId === 6) {
        const placements =
          (current.answers.placements as Record<string, Station6Category>) ??
          {};
        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let wrongCount = 0;

        for (const card of STATION6_CARDS) {
          const placedCategory = placements[card.id];
          if (placedCategory) {
            if (placedCategory === STATION6_CORRECT_MAP[card.id]) {
              nextItemResults[card.id] = 'correct';
              correctCount++;
            } else {
              nextItemResults[card.id] = 'needs_fix';
              wrongCount++;
            }
          }
        }

        const totalCards = STATION6_CARDS.length;
        const placedCount = Object.keys(placements).length;

        if (correctCount === totalCards) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              6: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage:
                  'Kiváló munka! Felismertétek a két mese hasonlóságait és különbségeit!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        let feedbackMessage =
          'Javítsd a pirossal jelölt kártyákat! A jó helyen lévők megmaradtak.';
        if (placedCount === 0) {
          feedbackMessage =
            'Először helyezd el a kártyákat a három gyűjtőterület egyikére!';
        } else if (placedCount < totalCards && wrongCount === 0) {
          feedbackMessage =
            'Szép kezdés! Helyezd el a többi kártyát is, majd ellenőrizd újra!';
        } else if (placedCount < totalCards && wrongCount > 0) {
          feedbackMessage =
            'Helyezd el a maradék kártyákat is, és javítsd a pirossal jelölteket!';
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            6: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (stationId === 7) {
        const placements =
          (current.answers.placements as Record<string, Station7Category>) ??
          {};
        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let wrongCount = 0;

        for (const trait of STATION7_TRAITS) {
          const placedCategory = placements[trait.id];
          if (placedCategory) {
            if (placedCategory === STATION7_CORRECT_MAP[trait.id]) {
              nextItemResults[trait.id] = 'correct';
              correctCount++;
            } else {
              nextItemResults[trait.id] = 'needs_fix';
              wrongCount++;
            }
          }
        }

        const totalTraits = STATION7_TRAITS.length;
        const placedCount = Object.keys(placements).length;

        if (correctCount === totalTraits) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              7: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage:
                  'Ügyes nyomozók! Felismertétek a szereplők belső tulajdonságait!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        let feedbackMessage =
          'Javítsd a pirossal jelölt tulajdonságokat! A jó helyen lévők megmaradtak.';
        if (placedCount === 0) {
          feedbackMessage =
            'Először helyezd el a tulajdonságokat a három gyűjtőterület egyikére!';
        } else if (placedCount < totalTraits && wrongCount === 0) {
          feedbackMessage =
            'Szép kezdés! Helyezd el a többi tulajdonságot is, majd ellenőrizd újra!';
        } else if (placedCount < totalTraits && wrongCount > 0) {
          feedbackMessage =
            'Helyezd el a maradék kártyákat is, és javítsd a pirossal jelölteket!';
        }

        return {
          ...prev,
          stations: {
            ...prev.stations,
            7: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (stationId === 8) {
        const choices =
          (current.answers.choices as Record<string, 'a' | 'b' | 'c'>) ?? {};

        const nextItemResults: Record<string, ItemEvaluation> = {};
        let correctCount = 0;
        let unansweredCount = 0;

        for (const q of STATION8_QUESTIONS) {
          const key = String(q.id);
          const chosen = choices[key];
          if (!chosen) {
            unansweredCount++;
            nextItemResults[key] = 'needs_fix';
          } else if (chosen === q.correctOptionId) {
            nextItemResults[key] = 'correct';
            correctCount++;
          } else {
            nextItemResults[key] = 'needs_fix';
          }
        }

        if (correctCount === STATION8_QUESTIONS.length) {
          return {
            ...prev,
            stations: {
              ...prev.stations,
              8: {
                ...current,
                checkStatus: 'correct',
                feedbackMessage:
                  'Kiváló! Megfejtettétek a két mese legfontosabb tanulságát!',
                answers: {
                  ...current.answers,
                  lastCheckedScore: correctCount,
                },
                itemResults: nextItemResults,
              },
            },
          };
        }

        const feedbackMessage =
          unansweredCount === STATION8_QUESTIONS.length
            ? 'Válassz egy választ minden kérdésnél!'
            : unansweredCount > 0
            ? 'Válaszolj a hiányzó kérdésekre, és javítsd a pirossal jelölteket!'
            : 'Javítsd a pirossal jelölt kérdéseket!';

        return {
          ...prev,
          stations: {
            ...prev.stations,
            8: {
              ...current,
              checkStatus: 'needs_fix',
              feedbackMessage,
              answers: {
                ...current.answers,
                lastCheckedScore: correctCount,
              },
              itemResults: nextItemResults,
            },
          },
        };
      }

      if (!meta.hasTask) {
        return {
          ...prev,
          stations: {
            ...prev.stations,
            [stationId]: {
              ...current,
              checkStatus: 'pending_task',
              feedbackMessage:
                'Ehhez az állomáshoz még nem tartozik feladat – amint megkapja a feladatát, itt ellenőrizheted a válaszaidat.',
            },
          },
        };
      }
      return prev;
    });
  }, []);

  const retryStation = useCallback((stationId: StationId) => {
    setState((prev) => ({
      ...prev,
      stations: {
        ...prev.stations,
        [stationId]: {
          ...prev.stations[stationId],
          checkStatus: 'idle',
          feedbackMessage: null,
          answers:
            stationId === 1
              ? createStation1InitialAnswers()
              : stationId === 2
              ? createStation2InitialAnswers()
              : stationId === 3
              ? createStation3InitialAnswers()
              : stationId === 4
              ? createStation4InitialAnswers()
              : stationId === 5
              ? createStation5InitialAnswers()
              : stationId === 6
              ? createStation6InitialAnswers()
              : stationId === 7
              ? createStation7InitialAnswers()
              : stationId === 8
              ? createStation8InitialAnswers()
              : {},
          itemResults: {},
        },
      },
    }));
  }, []);

  const updateExtraPoemRow = useCallback(
    (rowIndex: number, side: 'left' | 'right', value: string) => {
      setState((prev) => {
        if (rowIndex < 0 || rowIndex >= EXTRA_SPINE_LETTERS.length) {
          return prev;
        }
        const nextPoem = prev.extraPoem.map((row, idx) =>
          idx === rowIndex ? {...row, [side]: value} : row
        );
        return {
          ...prev,
          extraPoem: nextPoem,
        };
      });
    },
    []
  );

  const clearExtraPoem = useCallback(() => {
    setState((prev) => ({
      ...prev,
      extraPoem: createInitialExtraPoem(),
    }));
  }, []);

  const resetAll = useCallback(() => {
    const fresh = createInitialState();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setState(fresh);
  }, []);

  return {
    state,
    goToHome,
    goToStation,
    goToCelebration,
    goToExtraQuest,
    goBack,
    goNext,
    updateStationAnswers,
    placeStation1Word,
    selectStation2Phrase,
    selectStation3Choice,
    selectStation4Phrase,
    placeStation5Event,
    placeStation6Card,
    placeStation7Trait,
    selectStation8Choice,
    updateExtraPoemRow,
    clearExtraPoem,
    checkStation,
    retryStation,
    resetAll,
  };
}
