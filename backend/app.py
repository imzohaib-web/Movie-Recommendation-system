"""
app.py
Flask REST API backend for the Movie Recommendation System.

Endpoints:
    GET  /api/movies          — all movie titles (for search dropdown)
    GET  /api/featured        — top-popularity movie for Hero section
    POST /api/recommend       — get recommendations for a given movie title
    GET  /api/health          — health check

Run:
    pip install flask flask-cors
    python app.py
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from recommendation import recommend, get_all_titles, get_featured_movie

app = Flask(__name__)
CORS(app)   # Allow React dev server (localhost:5173) to call this API


# ── Health Check ──────────────────────────────────────────────────────────────
@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "ok", "message": "Movie Recommender API is running"})


# ── All Movie Titles ───────────────────────────────────────────────────────────
@app.route('/api/movies', methods=['GET'])
def all_movies():
    """Returns sorted list of all movie titles for the search/select input."""
    titles = get_all_titles()
    return jsonify({"titles": titles, "count": len(titles)})


# ── Featured Movie (Hero) ──────────────────────────────────────────────────────
@app.route('/api/featured', methods=['GET'])
def featured():
    """Returns the most popular movie for the Hero banner."""
    movie = get_featured_movie()
    return jsonify(movie)


# ── Recommend ─────────────────────────────────────────────────────────────────
@app.route('/api/recommend', methods=['POST'])
def get_recommendations():
    """
    Request body (JSON):
        { "title": "Avatar", "top_n": 10 }

    Response:
        { "query": "Avatar", "results": [ {...}, ... ] }
    """
    data = request.get_json(silent=True)

    if not data or 'title' not in data:
        return jsonify({"error": "Please provide a 'title' in the request body."}), 400

    title = data['title'].strip()
    top_n = int(data.get('top_n', 10))
    top_n = max(1, min(top_n, 20))   # clamp between 1 and 20

    results = recommend(title, top_n=top_n)

    if not results:
        return jsonify({"error": f"Movie '{title}' not found in the dataset."}), 404

    return jsonify({"query": title, "count": len(results), "results": results})


# ── Entry Point ───────────────────────────────────────────────────────────────
if __name__ == '__main__':
    print("Movie Recommender API starting on http://localhost:5000")
    app.run(debug=True, port=5000)