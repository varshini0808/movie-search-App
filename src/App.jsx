import { useState, useEffect } from 'react'
import './App.css'
import Navbar from "./components/Navbar";
import Searchbar from "./components/Searchbar";
import MovieList from "./components/MovieList";
import { searchMovies } from './services/api';
import { getMovieDetails } from "./services/api";
import MovieModel from "./components/MovieModel";

function App() {

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadMovies() {
      setLoading(true);
      const movieData = await searchMovies("batman");
      setMovies(movieData);
      setLoading(false);
    }

    loadMovies();
  }, []);

  async function handleSearch(query) {
    if(query.trim()==="") return setMovies([]);
    const results = await searchMovies(query);

    setMovies(results);
  }

  async function handleMovieClick(id) {
    const details = await getMovieDetails(id);
    setSelectedMovie(details);
  }

  function closeModel() {
    setSelectedMovie(null);
  }

  return (
    <div className="App">
      <Navbar />
      <Searchbar onSearch={handleSearch}/>
      {loading ? (
        <h2 className="loading">Loading...</h2>
      ) : (
        <MovieList movies={movies} onMovieClick={handleMovieClick}/>
      )}
      {selectedMovie && (
        <MovieModel movie={selectedMovie} closeModel={closeModel} />
       )
      }
      
    </div>
  )
}

export default App
