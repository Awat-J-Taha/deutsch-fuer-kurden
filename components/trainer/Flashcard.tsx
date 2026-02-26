
import React, { useState, useEffect } from 'react';
import type { PhraseWithProgress } from '../../types';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface FlashcardProps {
  phrase: PhraseWithProgress;
  onAnswer: (isCorrect: boolean) => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ phrase, onAnswer }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setIsFlipped(false);
  }, [phrase]);

  const handleFlip = () => {
    setIsFlipped(true);
  };

  return (
    <div className="space-y-4">
      <Card className="min-h-[250px] flex items-center justify-center text-center">
        {!isFlipped ? (
          <div>
            <p className="text-3xl font-bold ltr">{phrase.de}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-3xl font-bold">{phrase.ckb_arab}</p>
            <p className="text-xl text-secondary-500">{phrase.ckb_latn}</p>
          </div>
        )}
      </Card>
      
      {!isFlipped ? (
        <Button onClick={handleFlip} className="w-full" size="lg">
          پیشاندانی وەڵام
        </Button>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <Button onClick={() => onAnswer(false)} variant="danger" size="lg">
            هەڵە بوو
          </Button>
          <Button onClick={() => onAnswer(true)} variant="success" size="lg">
            ڕاست بوو
          </Button>
        </div>
      )}
    </div>
  );
};

export default Flashcard;
