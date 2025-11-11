import axios from "axios"
const API_KEY="8f3af0de3b0092e57d5fc88c5e34062f";
const BASE_URL="https://api.themoviedb.org/3";

//!using fetch method()

// export const getPopularMovies=async ()=>{
//     const response=await fetch(${BASE_URL}/movie/popular?api_key=${API_KEY});
//     const data=await response.json();
//     return data.results;
// };

//!axios
export const getPopularMovies = async()=>{
    try{
        const data=(await axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)).data;
        return data.results
    }catch(error){
        console.error("error fetching movies:", error);
        return [];
        
    }
}

export const searchMovies = async (query) => {
    const data=(await axios(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`)).data
    return data.results;
    
//! fetch()
    // const data=await response.json();
    // return data.results;
};