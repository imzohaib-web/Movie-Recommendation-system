"""
recommendation.py
Core recommendation logic — loads pkl files and returns similar movies.
"""

import os
import pickle

import requests
from dotenv import load_dotenv

load_dotenv()

TMDB_API_KEY = os.getenv("TMDB_API_KEY", "")
TMDB_SEARCH_URL = "https://api.themoviedb.org/3/search/movie"
TMDB_IMG_BASE = "https://image.tmdb.org/t/p/w500"
PLACEHOLDER_POSTER = "https://via.placeholder.com/300x450?text=No+Poster"


def get_poster_path(title: str) -> str:
    if not TMDB_API_KEY:
        return ""
    try:
        res = requests.get(
            TMDB_SEARCH_URL,
            params={"api_key": TMDB_API_KEY, "query": title},
            timeout=8,
        )
        res.raise_for_status()
        results = res.json().get("results", [])
        if results and results[0].get("poster_path"):
            return f"{TMDB_IMG_BASE}{results[0]['poster_path']}"
    except requests.RequestException:
        pass
    return ""


# ── Load model artifacts once at import time ──────────────────────────────────
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(BASE_DIR, "movies.pkl"), "rb") as f:
    movies = pickle.load(f)  # DataFrame: id, title, vote_average, popularity

with open(os.path.join(BASE_DIR, "similarity.pkl"), "rb") as f:
    similarity = pickle.load(f)  # 2D cosine similarity matrix


def get_all_titles():
    """Return sorted list of all movie titles."""
    return sorted(movies["title"].dropna().tolist())


def recommend(movie_title: str, top_n: int = 10) -> list[dict]:
    """
    Return top_n movies most similar to movie_title.

    Each result dict contains:
        title, rating, popularity, similarity_score, match_percent, poster
    """
    mask = movies["title"].str.lower() == movie_title.strip().lower()
    matches = movies[mask]

    if matches.empty:
        return []

    idx = matches.index[0]

    sim_scores = list(enumerate(similarity[idx]))
    sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)[1 : top_n + 1]

    results = []
    for movie_idx, score in sim_scores:
        row = movies.iloc[movie_idx]
        title = str(row["title"])
        poster = get_poster_path(title)
        results.append({
            "title": title,
            "rating": round(float(row.get("vote_average", 0)), 1),
            "popularity": round(float(row.get("popularity", 0)), 1),
            "similarity_score": round(float(score), 4),
            "match_percent": f"{round(score * 100)}%",
            "poster": poster or PLACEHOLDER_POSTER,
        })

    return results


def get_featured_movie() -> dict:
    """Return the highest-popularity movie for the Hero section."""
    top = movies.sort_values("popularity", ascending=False).iloc[0]
    title = str(top["title"])
    poster = get_poster_path(title)
    return {
        "title": title,
        "rating": round(float(top.get("vote_average", 0)), 1),
        "popularity": round(float(top.get("popularity", 0)), 1),
        "poster": poster or PLACEHOLDER_POSTER,
    }
