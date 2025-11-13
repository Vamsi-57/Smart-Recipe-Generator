// pages/index.js
import { useState, useEffect } from 'react';
import Link from 'next/link';
import RecipeCard from '../components/RecipeCard';

export default function Home() {
  const [recipes, setRecipes] = useState([]);              // All recipes from JSON
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [textInput, setTextInput] = useState('');          // Ingredients entered as text
  const [userIngredients, setUserIngredients] = useState([]); // Combined list of ingredients from text + image
  const [dietaryFilter, setDietaryFilter] = useState([]);  // e.g. ["Vegetarian", "Gluten-Free"]
  const [difficultyFilter, setDifficultyFilter] = useState(''); // e.g. "Easy", "Medium", "Hard"
  const [maxTime, setMaxTime] = useState(60);              // Max total minutes
  const [loading, setLoading] = useState(false);          // Loading state for image analysis
  const [error, setError] = useState('');                 // Error message

  // Load recipes data on mount
  useEffect(() => {
    async function loadData() {
      const res = await fetch('/data/recipes.json');
      const data = await res.json();
      setRecipes(data);
      setFilteredRecipes(data);
    }
    loadData();
  }, []);

  // Apply filters whenever relevant state changes
  useEffect(() => {
    if (!recipes) return;
    let results = recipes;

    // Filter by dietary tags (all selected tags must be present)
    if (dietaryFilter.length > 0) {
      results = results.filter(recipe =>
        dietaryFilter.every(tag => recipe.dietaryTags.includes(tag))
      );
    }
    // Filter by difficulty
    if (difficultyFilter) {
      results = results.filter(recipe => recipe.difficulty === difficultyFilter);
    }
    // Filter by total time (prep + cook)
    if (maxTime) {
      results = results.filter(
        recipe => (recipe.prepTime + recipe.cookTime) <= maxTime
      );
    }
    // Filter by user-entered ingredients: require all those words in recipe ingredient names
    if (userIngredients.length > 0) {
      results = results.filter(recipe => {
        const names = recipe.ingredients.map(i => i.name.toLowerCase()).join(' ');
        return userIngredients.every(ing =>
          names.includes(ing.toLowerCase())
        );
      });
    }
    setFilteredRecipes(results);
  }, [recipes, dietaryFilter, difficultyFilter, maxTime, userIngredients]);

  // Handle adding text-input ingredients
  const addTextIngredients = () => {
    if (!textInput) return;
    const parts = textInput.split(',').map(s => s.trim()).filter(s => s);
    setUserIngredients(prev => Array.from(new Set([...prev, ...parts])));
    setTextInput('');
  };

  // Handle image file upload and recognition via API
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    setError('');
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result.split(',')[1];
      console.log('Uploading base64 image:', base64.slice(0, 50));
      try {
        const res = await fetch('/api/recognize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: base64 }),
        });
        console.log('Clarifai labels:', data.labels);
        const data = await res.json();
        if (data.labels) {
          setUserIngredients(prev =>
            Array.from(new Set([...prev, ...data.labels]))
          );
        } else {
          setError('No labels returned');
        }
      } catch (err) {
        console.error(err);
        setError('Image recognition failed');
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Smart Recipe Generator</h1>

      {/* Ingredient Input */}
      <div className="mb-4">
        <div className="flex">
          <input
            type="text"
            value={textInput}
            onChange={e => setTextInput(e.target.value)}
            placeholder="Enter ingredients (comma-separated)..."
            className="border rounded-l px-4 py-2 w-full focus:outline-none"
          />
          <button
            onClick={addTextIngredients}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r font-bold"
          >
            Add
          </button>
        </div>
        <div className="mt-2">
          <label className="block mb-1 font-medium">Or upload an image of ingredients:</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          {loading && <p className="text-blue-500">Analyzing image...</p>}
          {error && <p className="text-red-500">Error: {error}</p>}
        </div>
        {/* Display accumulated ingredients */}
        {userIngredients.length > 0 && (
          <div className="mt-2">
            <strong>Ingredients to use:</strong> {userIngredients.join(', ')}
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="mb-6 p-4 border rounded shadow-sm">
        <h2 className="text-xl font-semibold mb-2">Filters</h2>
        <div className="flex flex-wrap gap-4">
          {/* Dietary Tags Filter */}
          <div>
            <label className="font-medium">Dietary:</label><br/>
            {["Vegetarian","Vegan","Gluten-Free","Nut-Free","High-Protein"].map(tag => (
              <label key={tag} className="inline-flex items-center mr-3">
                <input
                  type="checkbox"
                  value={tag}
                  checked={dietaryFilter.includes(tag)}
                  onChange={e => {
                    const val = e.target.value;
                    setDietaryFilter(prev =>
                      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
                    );
                  }}
                  className="mr-1"
                />
                {tag}
              </label>
            ))}
          </div>
          {/* Difficulty Filter */}
          <div>
            <label className="font-medium">Difficulty:</label><br/>
            <select
              value={difficultyFilter}
              onChange={e => setDifficultyFilter(e.target.value)}
              className="border rounded px-2 py-1"
            >
              <option value="">All</option>
              {["Easy","Medium","Hard"].map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>
          {/* Cooking Time Filter */}
          <div>
            <label className="font-medium">Max Time (min): {maxTime}</label><br/>
            <input
              type="range"
              min="10"
              max="120"
              step="5"
              value={maxTime}
              onChange={e => setMaxTime(Number(e.target.value))}
              className="w-48"
            />
          </div>
        </div>
      </div>

      {/* Recipe List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
        {filteredRecipes.length === 0 && (
          <p className="text-gray-600">No recipes match the current filters.</p>
        )}
      </div>
    </div>
  );
}
