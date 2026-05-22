import "../css/MovieModel.css"
export default function MovieModel({ movie,closeModel }) {

  return (
    <div className="model-overlay">
      <div className="model">

        <button className="close-btn" onClick={closeModel}>X</button>

        <img src={movie.Poster && movie.Poster !== "N/A"? movie.Poster: "/no-image.png"} alt={movie.Title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/no-image.png";
        }}
        />

        <div className="movie-info">
          <h2>{movie.Title}</h2>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Language:</strong> {movie.Language}</p>
          <p><strong>Released:</strong> {movie.Released}</p>
          <p><strong>Rating:</strong> ⭐ {movie.imdbRating}</p>
          <p><strong>Runtime:</strong> {movie.Runtime}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Awards:</strong> {movie.Awards}</p>
          <p><strong>Box Office:</strong> {movie.BoxOffice}</p>
          <p className="plot"><strong>Plot:</strong> {movie.Plot}</p>

        </div>

      </div>

    </div>
  );
}