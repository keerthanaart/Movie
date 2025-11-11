import React from 'react';
import { useMovieContext } from '../contexts/MovieContext';
import MovieCard from '../Components/MovieCard';
import "../styles/moviecard.css";

const Favorite = () => {
  const { favorites } = useMovieContext();

  if (favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favourites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favourite Movies</h2>
      <p>Start adding movies to your favourites — they’ll show up here!</p>
    </div>
  );
};

export default Favorite;