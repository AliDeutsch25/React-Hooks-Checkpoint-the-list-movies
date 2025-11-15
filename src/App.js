import React, { useState } from 'react';
import moviesData from './moviesData';
import MovieList from './MovieList';
import Filter from './Filter';
import AddMovie from './AddMovie';
function App() {
    const [movies, setMovies] = useState(moviesData);
  const [filterTitle, setFilterTitle] = useState('');
  const [filterRate, setFilterRate] = useState(0);

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRate
  );
  return (
    <div style={{ padding: 20 }}>
      <h1>🎬 Mes Films Préférés</h1>
      <Filter
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
      />
      <AddMovie onAdd={handleAddMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  )
}

export default App

