# Smart Recipe Generator

A Next.js application that suggests recipes based on input ingredients (text or image). Includes a static recipe database, filtering, adjustable servings, and user ratings/favorites.

## Features

- Enter ingredients by typing or uploading a photo (uses Clarifai for image recognition).
- Static database of recipes with ingredients, instructions, nutrition, cook time, difficulty, and dietary tags.
- Filter by available ingredients, dietary restrictions, difficulty, and total cooking time.
- Adjust serving size; ingredient quantities and nutrition values recalculate.
- Rate recipes (1–5 stars) and favorite recipes (persisted in browser `localStorage`:contentReference[oaicite:28]{index=28}).
- Responsive design with Tailwind CSS:contentReference[oaicite:29]{index=29}:contentReference[oaicite:30]{index=30}.
- Loading indicators and error handling on image analysis.

## Setup (Local)

1. **Clone the repo**:
   ```bash
   git clone https://github.com/yourusername/smart-recipe-generator.git
   cd smart-recipe-generator
