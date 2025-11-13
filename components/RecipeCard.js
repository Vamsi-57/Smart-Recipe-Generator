// components/RecipeCard.js
import { useState, useEffect } from 'react';
import Link from 'next/link';
import FavoriteButton from './FavoriteButton';
import StarRating from './StarRating';  

export default function RecipeCard({ recipe }) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Check localStorage for favorite status on mount
  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favs.includes(recipe.id));
  }, [recipe.id]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
      // Remove from favorites
      const updated = favs.filter(id => id !== recipe.id);
      localStorage.setItem('favorites', JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      // Add to favorites
      favs.push(recipe.id);
      localStorage.setItem('favorites', JSON.stringify(favs));
      setIsFavorite(true);
    }
  };

  return (
    <div className="border rounded shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img src={recipe.image} alt={recipe.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{recipe.name}</h3>
        <p className="text-gray-600 mb-2">
          {recipe.prepTime + recipe.cookTime} min | {recipe.difficulty}
        </p>
        <FavoriteButton 
          recipeId={recipe.id} 
          isFavorite={isFavorite} 
          onToggle={toggleFavorite} 
        />
        <Link href={`/recipes/${recipe.id}`}>
          <a className="inline-block mt-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded">
            View Recipe
          </a>
        </Link>
      </div>
    </div>
  );
}
