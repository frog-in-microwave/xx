import { useEffect, useState } from 'react'
import "./App.css"
import Movie_block from './Movie_block.jsx'



function App() {

  
  let fetch_movies = async () => {
    let response = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=c76fb1cae0db5ee293e6b2a45bd7d0ae&language=en-US&page=1");
    let data = await response.json();
    console.log(data);
     set_movie_list(data.results);
  }


  let [movie_list , set_movie_list] = useState([]);



  useEffect(() => {
    fetch_movies();
  } , []);
  return(
    <>
    {movie_list.length > 1 && (<Movie_block movie={movie_list[1]}></Movie_block>)}
      
    </>
  )

}

export default App
