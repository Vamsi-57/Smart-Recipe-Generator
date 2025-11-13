import { useEffect, useState } from 'react';

export default function FavoriteButton({ recipeId }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favs.includes(recipeId));
  }, [recipeId]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    let updated;
    if (favs.includes(recipeId)) {
      updated = favs.filter(id => id !== recipeId);
    } else {
      updated = [...favs, recipeId];
    }
    localStorage.setItem('favorites', JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };

  return (
    <button
      onClick={toggleFavorite}
      title={isFavorite ? 'Unfavorite' : 'Favorite'}
      className="text-xl cursor-pointer"
    >
      {isFavorite ? '♥' : '♡'}
    </button>
  );
}
