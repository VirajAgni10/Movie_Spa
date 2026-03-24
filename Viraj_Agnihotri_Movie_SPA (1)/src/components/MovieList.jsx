import MovieCard from "./MovieCard";

function MovieList({movies}){

if(movies.length===0){
return <p>No movies added yet</p>;
}

return(
<div>
{movies.map((movie,index)=>(
<MovieCard key={index} movie={movie}/>
))}
</div>
);
}

export default MovieList;
