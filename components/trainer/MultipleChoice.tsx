
import React, { useState, useMemo } from 'react';
import type { PhraseWithProgress } from '../../types';
import { shuffleArray } from '../../utils/helpers';
import Button from '../ui/Button';
import Card from '../ui/Card';

type LanguageKey = 'de' | 'ckb_arab' | 'ckb_latn';

interface MultipleChoiceProps {
  correctPhrase: PhraseWithProgress;
  allPhrases: PhraseWithProgress[];
  onAnswer: (isCorrect: boolean) => void;
  questionLang: LanguageKey;
  answerLang: LanguageKey;
}

const MultipleChoice: React.FC<MultipleChoiceProps> = ({ correctPhrase, allPhrases, onAnswer, questionLang, answerLang }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const options = useMemo(() => {
    const wrongOptions = allPhrases
      .filter(p => p.phrase_id !== correctPhrase.phrase_id)
      .map(p => ({
        id: p.phrase_id,
        text: p[answerLang]
      }));

    const shuffledWrong = shuffleArray(wrongOptions).slice(0, 3);
    const allOptions = [
      { id: correctPhrase.phrase_id, text: correctPhrase[answerLang] },
      ...shuffledWrong,
    ];
    return shuffleArray(allOptions);
  }, [correctPhrase, allPhrases, answerLang]);

  const handleOptionClick = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOption(optionId);
    setIsAnswered(true);
  };
  
  const handleNext = () => {
    onAnswer(selectedOption === correctPhrase.phrase_id);
  };
  
  const getButtonVariant = (optionId: string) => {
    if (!isAnswered) return 'secondary';
    if (optionId === correctPhrase.phrase_id) return 'success';
    if (optionId === selectedOption) return 'danger';
    return 'secondary';
  };

  return (
    <div className="space-y-4">
      <Card className="min-h-[150px] flex items-center justify-center text-center">
        <div>
          <p className="text-sm text-secondary-500 mb-2">ئەم ڕستەیە وەرگێڕە:</p>
          <p className={`text-2xl font-bold ${questionLang === 'de' ? 'ltr' : ''}`}>{correctPhrase[questionLang]}</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3">
        {options.map((option) => (
          <Button
            key={option.id}
            variant={getButtonVariant(option.id)}
            size="lg"
            onClick={() => handleOptionClick(option.id)}
            disabled={isAnswered}
            className={`w-full text-center ${answerLang === 'de' ? 'ltr' : ''}`}
          >
            {option.text}
          </Button>
        ))}
      </div>
      
      {isAnswered && (
        <Button onClick={handleNext} className="w-full" size="lg">
          دواتر
        </Button>
      )}
    </div>
  );
};

export default MultipleChoice;
