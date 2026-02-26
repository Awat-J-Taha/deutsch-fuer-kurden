
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLessonBySlug, getPhraseById } from '../services/db';
import type { Lesson, DialogItem, PhraseWithProgress } from '../types';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const LessonView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [phrasesMap, setPhrasesMap] = useState<Map<string, PhraseWithProgress>>(new Map());
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchLesson = async () => {
      if (!slug) return;
      setLoading(true);
      const lessonData = await getLessonBySlug(slug);
      setLesson(lessonData);
      
      if(lessonData){
          const newPhrasesMap = new Map<string, PhraseWithProgress>();
          for (const item of lessonData.dialog) {
              if (item.ref) {
                  const phrase = await getPhraseById(item.ref);
                  if (phrase) newPhrasesMap.set(item.ref, phrase);
              } else {
                 const phraseId = `lesson_${lessonData.slug}_${lessonData.dialog.indexOf(item)}`;
                 const phrase = await getPhraseById(phraseId);
                 if (phrase) newPhrasesMap.set(phraseId, phrase);
              }
          }
          setPhrasesMap(newPhrasesMap);
      }
      setLoading(false);
    };
    fetchLesson();
  }, [slug]);
  
  const getPhraseFromItem = (item: DialogItem, index: number): PhraseWithProgress | null => {
      if (item.ref) {
          return phrasesMap.get(item.ref) || null;
      }
      if (lesson) {
          const phraseId = `lesson_${lesson.slug}_${index}`;
          return phrasesMap.get(phraseId) || null;
      }
      return null;
  };

  if (loading) {
    return <div className="text-center">...بارکردن</div>;
  }

  if (!lesson) {
    return <div>وانەکە نەدۆزرایەوە.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold ltr text-right">{lesson.title}</h1>
            <p className="text-secondary-500">وانەی {lesson.order}</p>
        </div>
        <Link to={`/trainer/${slug}`}>
          <Button>دەستپێکردنی ڕاهێنان</Button>
        </Link>
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">گفتوگۆ</h2>
        <div className="space-y-4">
          {lesson.dialog.map((item, index) => {
            const phrase = getPhraseFromItem(item, index);
            if (!phrase || !phrase.de) return null;

            return (
              <div key={index} className="p-4 rounded-lg bg-secondary-100 dark:bg-secondary-700">
                <p className="text-lg ltr text-left mb-1 font-semibold text-secondary-900 dark:text-secondary-100">{phrase.de}</p>
                <p className="text-lg font-medium">{phrase.ckb_arab}</p>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">{phrase.ckb_latn}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default LessonView;
