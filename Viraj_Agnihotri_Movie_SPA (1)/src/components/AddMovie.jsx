import {useState} from "react";

function AddMovie({addMovie}){

const [title,setTitle]=useState("");
const [genre,setGenre]=useState("");
const [rating,setRating]=useState("");

const handleSubmit=(e)=>{
e.preventDefault();
addMovie({title,genre,rating});
setTitle("");
setGenre("");
setRating("");
};

return(
<form onSubmit={handleSubmit}>
<input placeholder="Movie Title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
<input placeholder="Genre" value={genre} onChange={(e)=>setGenre(e.target.value)}/>
<input placeholder="Rating" value={rating} onChange={(e)=>setRating(e.target.value)}/>
<button type="submit">Add</button>
</form>
);
}

export default AddMovie;
