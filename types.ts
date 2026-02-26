
export interface Phrase {
  phrase_id: string;
  de: string;
  ckb_arab: string;
  ckb_latn: string;
  tags: string[];
  cefr_level: string;
  srs_level?: number;
  next_review?: number; // timestamp
}

export interface DialogItem {
  ref?: string;
  de?: string;
  ckb_arab?: string;
  ckb_latn?: string;
  tags?: string[];
  cefr_level?: string;
  stage_direction?: {
    de: string;
  };
}

export interface Lesson {
  order: number;
  slug: string;
  title: string;
  dialog: DialogItem[];
}

export interface PhraseWithProgress extends Phrase {
  srs_level: number;
  next_review: number; // timestamp
}

export interface UserProgress {
  id: string; // 'user_progress'
  points: number;
  streak: number;
  last_practiced: number; // timestamp
}
