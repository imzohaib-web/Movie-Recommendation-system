import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieCard from './components/MovieCard';
import TrendingGrid from './components/TrendingGrid';
import Footer from './components/Footer';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';
const PLACEHOLDER_IMG = 'https://via.placeholder.com/300x450?text=';

function App() {
  const [allTitles, setAllTitles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [backendReady, setBackendReady] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/movies`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load movies');
        return res.json();
      })
      .then((data) => {
        setAllTitles(data.titles || []);
        setBackendReady(true);
        setError('');
      })
      .catch(() => {
        setError('Could not connect to backend. Make sure Flask is running on port 5000.');
        setBackendReady(false);
      });
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/featured`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load featured movie');
        return res.json();
      })
      .then((data) => setFeaturedMovie(data))
      .catch(() => {});
  }, []);

  const fetchRecommendations = useCallback(async (title) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, top_n: 10 }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong.');
        setRecommendations([]);
      } else {
        setRecommendations(data.results || []);
      }
    } catch {
      setError('Backend unreachable. Is Flask running on port 5000?');
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!selectedMovie) return;
    fetchRecommendations(selectedMovie);
  }, [selectedMovie, fetchRecommendations]);

  const filteredTitles =
    searchQuery.length >= 2
      ? allTitles
          .filter((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
          .slice(0, 8)
      : [];

  const handleSearchInput = (e) => {
    setSearchQuery(e.target.value);
    setShowDropdown(true);
    setRecommendations([]);
    setSelectedMovie('');
    if (error && backendReady) setError('');
  };

  const handleSelect = (title) => {
    setSelectedMovie(title);
    setSearchQuery(title);
    setShowDropdown(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      handleSelect(searchQuery.trim());
    }
  };

  return (
    <>
      <Navbar />
      <Hero featuredMovie={featuredMovie} />

      <main className="relative z-20 -mt-10 md:-mt-20 pb-section-gap flex flex-col gap-12 md:gap-16">
        <section className="pl-container-margin-mobile md:pl-container-margin-desktop pr-container-margin-mobile md:pr-container-margin-desktop">
          <h2 className="font-headline-xl text-headline-xl text-on-surface mb-4">
            Find Similar Movies
          </h2>

          <form onSubmit={handleSearchSubmit} className="relative max-w-xl">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchInput}
                  onFocus={() => setShowDropdown(true)}
                  onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                  placeholder="Search a movie (e.g. Inception, Avatar...)"
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
                />

                {showDropdown && filteredTitles.length > 0 && (
                  <ul className="absolute z-50 top-full mt-1 w-full bg-zinc-900 border border-white/10 rounded-lg overflow-hidden shadow-2xl">
                    {filteredTitles.map((title) => (
                      <li
                        key={title}
                        onMouseDown={() => handleSelect(title)}
                        className="px-4 py-2.5 text-sm text-white/80 hover:bg-red-600 hover:text-white cursor-pointer transition"
                      >
                        {title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-lg text-sm transition"
              >
                {loading ? 'Loading...' : 'Recommend'}
              </button>
            </div>
          </form>

          {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
        </section>

        <section className="pl-container-margin-mobile md:pl-container-margin-desktop">
          <h2 className="font-headline-xl text-headline-xl text-on-surface mb-6 pr-container-margin-mobile md:pr-container-margin-desktop">
            {selectedMovie ? `Because you searched "${selectedMovie}"` : 'Recommended for You'}
          </h2>

          {loading ? (
            <div className="flex gap-gutter-x pb-8">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="min-w-[160px] md:min-w-[200px] h-[260px] bg-white/5 animate-pulse rounded-lg"
                />
              ))}
            </div>
          ) : recommendations.length > 0 ? (
            <div className="flex overflow-x-auto gap-gutter-x pb-8 pr-container-margin-mobile md:pr-container-margin-desktop hide-scrollbar gradient-mask">
              {recommendations.map((movie) => (
                <MovieCard
                  key={movie.title}
                  title={movie.title}
                  match={movie.match_percent}
                  year={`★ ${movie.rating}`}
                  imageSrc={movie.poster}
                  isAIPick={movie.similarity_score > 0.3}
                  onClick={() => handleSelect(movie.title)}
                />
              ))}
            </div>
          ) : (
            <div className="flex overflow-x-auto gap-gutter-x pb-8 pr-container-margin-mobile md:pr-container-margin-desktop hide-scrollbar gradient-mask">
              {[
                { title: 'Search a movie above', match: '—', year: '—', isAIPick: false },
                { title: 'Get AI-powered picks', match: '—', year: '—', isAIPick: true },
                { title: 'Discover similar titles', match: '—', year: '—', isAIPick: false },
              ].map((movie) => (
                <MovieCard
                  key={movie.title}
                  title={movie.title}
                  match={movie.match}
                  year={movie.year}
                  imageSrc={`${PLACEHOLDER_IMG}${encodeURIComponent(movie.title)}`}
                  isAIPick={movie.isAIPick}
                />
              ))}
            </div>
          )}
        </section>

        <TrendingGrid />
      </main>

      <Footer />
    </>
  );
}

export default App;
