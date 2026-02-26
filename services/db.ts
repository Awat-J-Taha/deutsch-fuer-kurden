
import { openDB, IDBPDatabase } from 'idb';
import type { Lesson, Phrase, PhraseWithProgress, UserProgress, DialogItem } from '../types';
import { initialData } from './dataService';

const DB_NAME = 'DeutschFuerKurdenDB';
const DB_VERSION = 1;
const LESSONS_STORE = 'lessons';
const PHRASES_STORE = 'phrases';
const PROGRESS_STORE = 'progress';

let db: IDBPDatabase;

export async function initDB() {
  if (db) return db;

  db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        if (!db.objectStoreNames.contains(LESSONS_STORE)) {
          db.createObjectStore(LESSONS_STORE, { keyPath: 'slug' });
        }
        if (!db.objectStoreNames.contains(PHRASES_STORE)) {
          const phraseStore = db.createObjectStore(PHRASES_STORE, { keyPath: 'phrase_id' });
          phraseStore.createIndex('lesson_slug', 'lesson_slug');
        }
        if (!db.objectStoreNames.contains(PROGRESS_STORE)) {
          db.createObjectStore(PROGRESS_STORE, { keyPath: 'id' });
        }
      }
    },
  });
  return db;
}

export async function loadInitialData() {
  const db = await initDB();
  const tx = db.transaction([LESSONS_STORE, PHRASES_STORE, PROGRESS_STORE], 'readwrite');
  const lessonsStore = tx.objectStore(LESSONS_STORE);
  const phrasesStore = tx.objectStore(PHRASES_STORE);
  const progressStore = tx.objectStore(PROGRESS_STORE);

  const lessonsCount = await lessonsStore.count();
  if (lessonsCount === 0) {
    console.log('Loading initial data into IndexedDB...');
    
    // Add phrases from the global phrases list
    for (const phrase of initialData.phrases) {
        const fullPhrase: PhraseWithProgress = {
            ...phrase,
            srs_level: 0,
            next_review: Date.now()
        };
        await phrasesStore.put(fullPhrase);
    }

    const allPhrasesMap = new Map<string, Phrase>();
    initialData.phrases.forEach(p => allPhrasesMap.set(p.phrase_id, p));

    // Add lessons and their unique phrases
    for (const lesson of initialData.lessons) {
      await lessonsStore.put(lesson);
      for (const item of lesson.dialog) {
        if (!item.ref) { // This is a unique phrase to this lesson
            const phraseId = `lesson_${lesson.slug}_${lesson.dialog.indexOf(item)}`;
            const newPhrase: PhraseWithProgress = {
                phrase_id: phraseId,
                de: item.de || '',
                ckb_arab: item.ckb_arab || '',
                ckb_latn: item.ckb_latn || '',
                tags: item.tags || [],
                cefr_level: item.cefr_level || 'A1',
                srs_level: 0,
                next_review: Date.now()
            };
            if(newPhrase.de) {
              await phrasesStore.put(newPhrase);
            }
        }
      }
    }

    // Initialize user progress
    const progressCount = await progressStore.count();
    if(progressCount === 0) {
      const initialProgress: UserProgress = {
        id: 'user_progress',
        points: 0,
        streak: 0,
        last_practiced: 0
      };
      await progressStore.put(initialProgress);
    }

    await tx.done;
    console.log('Initial data loaded.');
  }
}

export async function getLessons(): Promise<Lesson[]> {
  const db = await initDB();
  return db.getAll(LESSONS_STORE);
}

export async function getLessonBySlug(slug: string): Promise<Lesson | undefined> {
    const db = await initDB();
    return db.get(LESSONS_STORE, slug);
}

export async function getPhraseById(id: string): Promise<PhraseWithProgress | undefined> {
    const db = await initDB();
    return db.get(PHRASES_STORE, id);
}

export async function getPhrasesForLesson(slug: string): Promise<PhraseWithProgress[]> {
  const db = await initDB();
  const lesson = await getLessonBySlug(slug);
  if (!lesson) return [];

  const allPhrasesMap = new Map<string, PhraseWithProgress>();
  const allPhrasesFromDB = await db.getAll(PHRASES_STORE);
  allPhrasesFromDB.forEach(p => allPhrasesMap.set(p.phrase_id, p));
  
  const lessonPhrases: PhraseWithProgress[] = [];
  
  for (const item of lesson.dialog) {
      let phrase: PhraseWithProgress | undefined;
      if (item.ref) {
          phrase = allPhrasesMap.get(item.ref);
      } else {
          const phraseId = `lesson_${lesson.slug}_${lesson.dialog.indexOf(item)}`;
          phrase = allPhrasesMap.get(phraseId);
      }
      if (phrase) {
        lessonPhrases.push(phrase);
      }
  }
  return lessonPhrases.filter(p => p.de && p.de.trim() !== '');
}


export async function getAllPhrasesDueForReview(): Promise<PhraseWithProgress[]> {
  const db = await initDB();
  const allPhrases = await db.getAll(PHRASES_STORE);
  const now = Date.now();
  return allPhrases.filter(p => p.next_review <= now);
}


export async function updatePhraseProgress(phraseId: string, srs_level: number, next_review: number): Promise<PhraseWithProgress> {
  const db = await initDB();
  const phrase = await db.get(PHRASES_STORE, phraseId);
  if (!phrase) {
    throw new Error(`Phrase with ID ${phraseId} not found.`);
  }
  const updatedPhrase = { ...phrase, srs_level, next_review };
  await db.put(PHRASES_STORE, updatedPhrase);
  return updatedPhrase;
}

export async function getUserProgress(): Promise<UserProgress> {
  const db = await initDB();
  let progress = await db.get(PROGRESS_STORE, 'user_progress');
  if(!progress) {
      const initialProgress: UserProgress = {
        id: 'user_progress',
        points: 0,
        streak: 0,
        last_practiced: 0
      };
      await db.put(PROGRESS_STORE, initialProgress);
      return initialProgress;
  }
  return progress;
}

export async function updateUserProgress(newProgress: Partial<UserProgress>): Promise<UserProgress> {
    const db = await initDB();
    const currentProgress = await getUserProgress();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastPracticedDate = new Date(currentProgress.last_practiced);
    lastPracticedDate.setHours(0, 0, 0, 0);
    
    let currentStreak = currentProgress.streak;
    
    const diffTime = today.getTime() - lastPracticedDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
        currentStreak += 1; // Increment streak if practiced on consecutive day
    } else if (diffDays > 1) {
        currentStreak = 1; // Reset if a day was missed
    } else if (diffDays === 0) {
      // Practiced today already, streak doesn't change
    } else {
       currentStreak = 1; // First practice
    }


    const updatedProgress: UserProgress = {
        ...currentProgress,
        ...newProgress,
        streak: currentStreak,
        last_practiced: Date.now()
    };
    
    await db.put(PROGRESS_STORE, updatedProgress);
    return updatedProgress;
}
