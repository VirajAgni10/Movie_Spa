import { useState } from "react";
import MovieList from "./components/MovieList";
import AddMovie from "./components/AddMovie";

function App() {
const [movies,setMovies]=useState([
{title:"Inception",genre:"Sci-Fi",rating:9},
{title:"Interstellar",genre:"Sci-Fi",rating:8},
{title:"The Dark Knight",genre:"Action",rating:9}
]);

const addMovie=(movie)=>{
setMovies([...movies,movie]);
};

return(
<div className="container">
<h1>🎬 Movie Recommendation SPA</h1>
<AddMovie addMovie={addMovie}/>
<MovieList movies={movies}/>
</div>
);
}

export default App;
