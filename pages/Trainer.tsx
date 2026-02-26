
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { PhraseWithProgress } from '../types';
import { getPhrasesForLesson, updatePhraseProgress } from '../services/db';
import { useAppContext } from '../context/AppContext';
import { calculateNextReview } from '../utils/srs';
import { shuffleArray } from '../utils/helpers';
import Button from '../components/ui/Button';
import Flashcard from '../components/trainer/Flashcard';
import MultipleChoice from '../components/trainer/MultipleChoice';
import ProgressBar from '../components/ui/ProgressBar';

type TrainerMode = 'flashcard' | 'multiple_choice_de' | 'multiple_choice_ckb';

const Trainer: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { updateProgress } = useAppContext();

  const [phrases, setPhrases] = useState<PhraseWithProgress[]>([]);
  const [queue, setQueue] = useState<PhraseWithProgress[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState<TrainerMode>('flashcard');
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  
  useEffect(() => {
    const fetchPhrases = async () => {
      if (!slug) return;
      const lessonPhrases = await getPhrasesForLesson(slug);
      const now = Date.now();
      const duePhrases = lessonPhrases.filter(p => p.next_review <= now);
      setPhrases(lessonPhrases);
      setQueue(shuffleArray(duePhrases.length > 5 ? duePhrases : lessonPhrases).slice(0, 10));
    };
    fetchPhrases();
  }, [slug]);

  const currentPhrase = useMemo(() => queue[currentIndex], [queue, currentIndex]);

  const handleAnswer = useCallback(async (isCorrect: boolean) => {
    const { nextSrsLevel, nextReviewDate } = calculateNextReview(currentPhrase.srs_level, isCorrect);
    await updatePhraseProgress(currentPhrase.phrase_id, nextSrsLevel, nextReviewDate);
    
    if (isCorrect) {
      setCorrectAnswers(c => c + 1);
      updateProgress({ points: 10 }); // Add 10 points
    }

    if (currentIndex < queue.length - 1) {
      setCurrentIndex(prev => prev + 1);
      // Change mode for next question
      const modes: TrainerMode[] = ['flashcard', 'multiple_choice_de', 'multiple_choice_ckb'];
      setMode(modes[Math.floor(Math.random() * modes.length)]);
    } else {
      setSessionCompleted(true);
    }
  }, [currentIndex, queue.length, currentPhrase, updateProgress]);

  if (queue.length === 0) {
    return <div className="text-center p-8">...بارکردنی ڕاهێنان</div>;
  }
  
  if (sessionCompleted) {
    return (
      <div className="text-center space-y-4 max-w-md mx-auto">
        <h2 className="text-3xl font-bold">پیرۆزە!</h2>
        <p className="text-xl">تۆ ڕاهێنانەکەت تەواو کرد.</p>
        <p className="text-lg">
          تۆ وەڵامی <span className="font-bold text-success">{correctAnswers}</span> لە <span className="font-bold">{queue.length}</span> پرسیارت بە دروستی دایەوە.
        </p>
        <Button onClick={() => navigate('/')} size="lg">گەڕانەوە بۆ داشبۆرد</Button>
      </div>
    );
  }

  const progress = ((currentIndex) / queue.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
       <ProgressBar progress={progress} />
      {mode === 'flashcard' && (
        <Flashcard phrase={currentPhrase} onAnswer={handleAnswer} />
      )}
      {mode === 'multiple_choice_de' && (
        <MultipleChoice
          key={currentPhrase.phrase_id}
          correctPhrase={currentPhrase}
          allPhrases={phrases}
          onAnswer={handleAnswer}
          questionLang="de"
          answerLang="ckb_arab"
        />
      )}
      {mode === 'multiple_choice_ckb' && (
        <MultipleChoice
          key={currentPhrase.phrase_id}
          correctPhrase={currentPhrase}
          allPhrases={phrases}
          onAnswer={handleAnswer}
          questionLang="ckb_arab"
          answerLang="de"
        />
      )}
      <div className="text-center text-sm text-secondary-500">
        {currentIndex + 1} / {queue.length}
      </div>
    </div>
  );
};

export default Trainer;
