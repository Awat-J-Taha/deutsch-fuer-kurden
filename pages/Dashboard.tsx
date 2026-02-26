
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getLessons } from '../services/db';
import { useAppContext } from '../context/AppContext';
import type { Lesson } from '../types';
import Card from '../components/ui/Card';
import { FireIcon, StarIcon } from '../components/ui/Icons';

const Dashboard: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const { progress } = useAppContext();

  useEffect(() => {
    const fetchLessons = async () => {
      const lessonData = await getLessons();
      lessonData.sort((a, b) => a.order - b.order);
      setLessons(lessonData);
    };
    fetchLessons();
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">داشبۆرد</h1>
      
      {progress && (
        <Card className="!p-0 overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">پێشکەوتنی تۆ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center p-4 bg-secondary-100 dark:bg-secondary-700 rounded-lg">
                <div className="p-3 rounded-full bg-yellow-400 text-white me-4">
                  <StarIcon />
                </div>
                <div>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400">خاڵەکان</p>
                  <p className="text-2xl font-bold">{progress.points}</p>
                </div>
              </div>
              <div className="flex items-center p-4 bg-secondary-100 dark:bg-secondary-700 rounded-lg">
                <div className="p-3 rounded-full bg-orange-500 text-white me-4">
                  <FireIcon />
                </div>
                <div>
                  <p className="text-sm text-secondary-500 dark:text-secondary-400">ستریكی ڕۆژانە</p>
                  <p className="text-2xl font-bold">{progress.streak}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      <div>
        <h2 className="text-2xl font-bold mb-4">وانەکان</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <Link key={lesson.slug} to={`/lesson/${lesson.slug}`}>
              <Card className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                <div className="flex-grow">
                  <p className="text-sm text-primary-500 font-semibold">وانەی {lesson.order}</p>
                  <h3 className="text-lg font-bold mt-1 ltr text-right">{lesson.title}</h3>
                </div>
                <div className="mt-4 text-sm font-medium text-primary-600 dark:text-primary-400">
                  دەستپێبکە →
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
