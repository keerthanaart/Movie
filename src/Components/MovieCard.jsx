import React from 'react';
import "../styles/moviecard.css";
import { useMovieContext } from '../contexts/MovieContext';
import { Link } from "react-router-dom"; 

const MovieCard = ({ movie }) => {
  const { poster_path, title, release_date } = movie;
  const { favorites, addToFavourites, removeFromFavourites } = useMovieContext();

  const isFavourite = favorites.some(fav => fav.id === movie.id);

  function onFavouriteClick() {
    if (isFavourite) {
      removeFromFavourites(movie.id);
    } else {
      addToFavourites(movie);
    }
  }

  return (
    <div className='movie-card'>
      <div className='movie-poster'>
        <Link to={`/movie/${movie.id}`}>
          <img
            src={
              poster_path
                ? `https://image.tmdb.org/t/p/w500${poster_path}`
                : '/no-image-available.png'
            }
            alt={title}
          />
        </Link>
        <div className='movie-overlay'>
          <button
            className={`favorite-btn ${isFavourite ? "active" : ""}`}
            onClick={onFavouriteClick}
          >
            &#9829;
          </button>
        </div>
      </div>

      <div className='movie-info'>
        <h3>{title}</h3>
        <p>{release_date ? release_date.split("-")[0] : "N/A"}</p>
      </div>
    </div>
  );
};

export default MovieCard;
