import React, { createContext, useContext, useEffect, useState } from 'react';

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favorites, setFavourites] = useState([]);

  useEffect(()=>
{
    const storedFavs=localStorage.getItem("favorites")
    if(storedFavs)setFavourites(JSON.parse(storedFavs))
},[])
useEffect(()=>
{
    localStorage.setItem('favorites',JSON.stringify(favorites))
},[favorites])

  const addToFavourites = (movie) => {
    setFavourites((prev) => {
      if (prev.some((fav) => fav.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFromFavourites = (movieId) => {
    setFavourites((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavourite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  const value = {
    favorites,
    addToFavourites,
    removeFromFavourites,
    isFavourite,
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};