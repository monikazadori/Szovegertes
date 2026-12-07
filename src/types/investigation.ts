export type StationId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type ActiveView = 'home' | StationId | 'celebration' | 'extra';

export type CheckStatus = 'idle' | 'correct' | 'needs_fix' | 'pending_task';

export type ItemEvaluation = 'correct' | 'needs_fix';

export type CharacterArtwork =
  | 'fox'
  | 'raven_meat'
  | 'raven_cheese'
  | 'compare_ravens'
  | 'hero_scene';

export interface StationMeta {
  id: StationId;
  title: string;
  artwork: CharacterArtwork;
  artworkAlt: string;
  hasTask: boolean;
}

export interface StationProgress {
  visited: boolean;
  checkStatus: CheckStatus;
  feedbackMessage: string | null;
  answers: Record<string, unknown>;
  itemResults: Record<string, ItemEvaluation>;
}

export interface ExtraPoemRow {
  left: string;
  right: string;
}

export interface InvestigationState {
  version: number;
  currentView: ActiveView;
  stations: Record<StationId, StationProgress>;
  extraPoem: ExtraPoemRow[];
}
