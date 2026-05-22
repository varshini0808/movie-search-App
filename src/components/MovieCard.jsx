import "../css/MovieCard.css"
import { getMovieDetails } from "../services/api";
import { useEffect, useState } from "react";

export default function MovieCard({movie, onMovieClick}) {

  const [details, setDetails] = useState(null);

  useEffect(() => {
    async function loadDetails() {
      const movieDetails = await getMovieDetails(movie.imdbID);
      setDetails(movieDetails);
    }

    loadDetails();

  }, [movie.imdbID]);
  return(
    <div className="movie-card" onClick={() => onMovieClick(movie.imdbID)}>
      <img src={movie.Poster && movie.Poster !== "N/A"? movie.Poster: "/no-image.png"} alt={movie.Title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/no-image.png";
        }}
      />
      <h2 className="title">{movie.Title}</h2>
      <div className="movie-card-info">
        <p className="year">{movie.Year}</p>
        <p className="rating">⭐{details?.imdbRating}</p>
        
      </div>
      <p className="genre">{details?.Genre}</p>
      <p className="language">{details?.Language}</p>
    </div>


  )
}