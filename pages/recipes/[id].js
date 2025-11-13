// pages/recipes/[id].js
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import StarRating from '../../components/StarRating';
import FavoriteButton from '../../components/FavoriteButton';

export default function RecipeDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [recipe, setRecipe] = useState(null);
  const [servings, setServings] = useState(1);

  // Load recipe data on mount (or when ID is ready)
  useEffect(() => {
    if (!id) return;
    async function loadRecipe() {
      const res = await fetch('/data/recipes.json');
      const data = await res.json();
      const found = data.find(r => r.id === parseInt(id));
      setRecipe(found);
      setServings(found ? found.servings : 1);
    }
    loadRecipe();
  }, [id]);

  if (!recipe) {
    return <p className="p-4">Loading recipe...</p>;
  }

  // Scale factor for ingredients/nutrition
  const scale = servings / recipe.servings;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{recipe.name}</h1>
      <img src={recipe.image} alt={recipe.name} className="w-full max-w-md mb-4 rounded shadow" />
      <div className="mb-4">
        <span className="inline-block bg-gray-200 px-2 py-1 mr-2">{recipe.cuisine}</span>
        <span className="inline-block bg-gray-200 px-2 py-1 mr-2">{recipe.mealType?.join(', ')}</span>
        <span className="inline-block bg-gray-200 px-2 py-1">{recipe.difficulty}</span>
      </div>

      {/* Serving size adjustment */}
      <div className="mb-4">
        <label className="font-medium">Servings: </label>
        <input
          type="number"
          min="1"
          value={servings}
          onChange={e => setServings(Number(e.target.value))}
          className="border px-2 py-1 w-16 text-center"
        />
        <span className="ml-2 text-sm"> (Original: {recipe.servings})</span>
      </div>

      {/* Ingredients with scaled quantities */}
      <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
      <ul className="list-disc list-inside mb-4">
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx}>
            {(ing.quantity * scale).toFixed(2)} {ing.unit} {ing.name}
          </li>
        ))}
      </ul>

      {/* Instructions */}
      <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
      <ol className="list-decimal list-inside mb-4">
        {recipe.instructions.map((step, i) => (
          <li key={i} className="mb-1">{step}</li>
        ))}
      </ol>

      {/* Nutritional Information scaled */}
      <h2 className="text-2xl font-semibold mb-2">Nutrition (per {servings} servings)</h2>
      <ul className="list-disc list-inside mb-4">
        <li>Calories: {(recipe.nutrition.calories * scale).toFixed(0)}</li>
        <li>Protein: {(recipe.nutrition.protein * scale).toFixed(1)} g</li>
        <li>Fat: {(recipe.nutrition.fat * scale).toFixed(1)} g</li>
        <li>Carbs: {(recipe.nutrition.carbs * scale).toFixed(1)} g</li>
      </ul>

      {/* User Rating and Favorite */}
      <div className="flex items-center gap-4">
        <div>
          <span className="font-medium">Your Rating:</span>{' '}
          <StarRating recipeId={recipe.id} />
        </div>
        <FavoriteButton recipeId={recipe.id} />
      </div>
    </div>
  );
}
