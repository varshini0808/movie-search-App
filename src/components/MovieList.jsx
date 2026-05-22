import MovieCard from "./MovieCard";
import "../css/MovieList.css"

export default function MovieList({movies, onMovieClick}) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (<MovieCard key={movie.imdbID} movie={movie} onMovieClick={onMovieClick}/>))}

    </div>
  )
}