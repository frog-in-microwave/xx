




function Movie_block(props){



    
    let movie = props.movie;
    console.log(movie.poster_path);
    return(
        <>
            <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt={movie.original_title} />
            <h2>{movie.original_title}</h2>
        </>
    )


}



export default Movie_block