# Movie Recommendation System

A full-stack movie recommendation app with a Flask API backend and a React/Vite frontend. The backend serves movie titles, featured movie data, and recommendation results from precomputed model files. The frontend provides a searchable movie interface and displays recommended movies.

## Features

- Search/select a movie title from the available dataset
- Get related movie recommendations
- Display a featured movie in the hero section
- Fetch movie poster images using the TMDB API
- Separate backend and frontend projects for easier development

## Project Structure

```text
.
+-- backend/
|   +-- app.py
|   +-- recommendation.py
|   +-- movies.pkl
|   +-- similarity.pkl
|   +-- requirements.txt
|   +-- .env.example
+-- frontend/
|   +-- src/
|   +-- public/
|   +-- package.json
|   +-- vite.config.js
|   +-- .env.example
+-- dataset/
```

## Requirements

- Python 3.10+
- Node.js 18+
- npm
- TMDB API key

## Environment Variables

Create backend and frontend environment files from the examples:

```powershell
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

Update the values:

```env
TMDB_API_KEY=your_tmdb_api_key_here
```

```env
VITE_API_BASE=/api
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

## Run The Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The backend runs at:

```text
http://localhost:5000
```

## Run The Frontend

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check whether the API is running |
| GET | `/api/movies` | Get all available movie titles |
| GET | `/api/featured` | Get the featured movie |
| POST | `/api/recommend` | Get recommendations for a selected movie |

Example recommendation request:

```json
{
  "title": "Avatar",
  "top_n": 10
}
```

## Build Frontend

```powershell
cd frontend
npm run build
```

## Push To GitHub

After creating an empty GitHub repository, connect it and push:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/movie-recommendation-system.git
git branch -M main
git push -u origin main
```

## Notes

- `.env` files are ignored and should not be committed.
- Keep `movies.pkl` and `similarity.pkl` in the `backend/` folder because the backend uses them for recommendations.
