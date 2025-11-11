import React from 'react';
import {  Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Favorite from './Components/Favorite';
import MovieDetails from './Components/MovieDetails'; 
import { MovieProvider } from './contexts/MovieContext';
import NavBar from './Components/Navbar';

function App() {
  return (
    <MovieProvider>

        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
    </MovieProvider>
  );
}

export default App;
