
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound: React.FC = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-primary-500">404</h1>
      <p className="text-2xl mt-4 font-semibold">پەڕەکە نەدۆزرایەوە</p>
      <p className="text-secondary-500 mt-2">ببورە، ئەو پەڕەیەی بەدوایدا دەگەڕێیت بوونی نییە.</p>
      <Link to="/" className="mt-8 inline-block">
        <Button size="lg">بگەڕێوە بۆ داشبۆرد</Button>
      </Link>
    </div>
  );
};

export default NotFound;
