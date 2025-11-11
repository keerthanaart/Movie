import React, { useEffect, useState } from 'react';
import "../styles/home.css";
import { searchMovies, getPopularMovies } from '../services/api';
import MovieCard from '../Components/MovieCard';

function Home() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);
  const handleSearch = async (e) => {
    e.preventDefault();

    if (searchQuery.trim() === "") return;

    setLoading(true);
    setError(null);

    try {
      const searchResults = await searchMovies(searchQuery);

      if (searchResults.length === 0) {
        setError("No movies found for your search.");
        setMovies([]);
      } else {
        setMovies(searchResults);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button 
          type="submit" 
          className="btn-success"
          disabled={loading}  
        >
          {loading ? "Searching..." : "Search"}  
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.length === 0 && !error ? (
            <h2 className="no-movies">No movies available.</h2>
          ) : (
            movies.map((movie) => <MovieCard movie={movie} key={movie.id} />)
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
