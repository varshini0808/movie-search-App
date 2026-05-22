import "../css/Searchbar.css"
import { useState } from "react"

export default function Searchbar({onSearch}) {
  const [movie, setMovie] = useState("");

  function handleSearch() {
    if (!movie.trim()) return;
    onSearch(movie);
    setMovie("");
  }
  return (
    <div className="searchbar">
      <h1>Find your next movie..!</h1>
      <p className="subtext">Search for movies,explore trending films and find your next favourite</p>
      <div className="search">
        <input type="text" placeholder="Search for movies" value={movie} onChange={(e) => setMovie(e.target.value)} 
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}/>
        <button className="search-btn" onClick={handleSearch}>Search</button>
      </div>
      
    </div>
  )
}