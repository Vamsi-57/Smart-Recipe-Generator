// components/StarRating.js
import { useState, useEffect } from 'react';

export default function StarRating({ recipeId }) {
  const [rating, setRating] = useState(0);

  // Load saved rating from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('ratings') || '{}');
    if (saved[recipeId]) {
      setRating(saved[recipeId]);
    }
  }, [recipeId]);

  const handleRate = (value) => {
    setRating(value);
    const saved = JSON.parse(localStorage.getItem('ratings') || '{}');
    saved[recipeId] = value;
    localStorage.setItem('ratings', JSON.stringify(saved));
  };

  return (
    <span className="text-xl">
      {[1,2,3,4,5].map(n => (
        <span
          key={n}
          onClick={() => handleRate(n)}
          className={`cursor-pointer ${n <= rating ? 'text-yellow-500' : 'text-gray-400'}`}
        >
          ★
        </span>
      ))}
    </span>
  );
}
