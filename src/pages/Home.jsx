import React, { useEffect, useState } from 'react'
import Moviiecard from '../Components/Moviiecard'
import axios from 'axios'
import Loading from '../Components/Loading'
const API_KEY = import.meta.env.VITE_API_KEY

const Home = () => {

 const [movies, setMovies] = useState([])
 const [page, setPage] = useState(1)
 const [search, setSearch] = useState('')
 const [isLoading, setIsLoading] = useState(true)

  const apiKey = import.meta.env.VITE_API_KEY  
 useEffect(() => {

     if(search){
      axios(`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=${apiKey}`)
      .then((res) => setMovies(res.data.results))
      .catch((err) => console.log(err)).finally(() => setIsLoading(false))
      return
     }
    axios(`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=${apiKey}`)
    .then((res) => setMovies(res.data.results))
    .catch((err) => console.log(err)).finally(() => setIsLoading(false))
 }, [page, search, isLoading, apiKey])

 if(isLoading){
  return <Loading />
 }

  return (
    <div className='p-4 pt-16'>
      <input type="text" placeholder='Search movies...' 
      className='p-2 w-3/4 md:w-1/2 border rounded-lg border-gray-700 bg-gray-800 bg-opacity-60 backdrop-blur-md text-white fixed top-16 left-1/2 transform -translate-x-1/2 focus:outline-none z-10'
      onChange={(e) => setSearch(e.target.value)}/>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {movies.map((movie, index) => (
          <Moviiecard key={index} movie={movie}/>
        ))}
      </div>
      <div className="flex justify-between mt-4">
        <button className='p-2 bg-gray-700 text-white rounded-lg'
        onClick={() => setPage(prev => prev-1)}
        disabled={page === 1}>
          Previous
        </button>
        <button className='p-2 bg-gray-700 text-white rounded-lg'
        onClick={() => setPage(prev => prev+1)}>
          Next
        </button>
      </div>
    </div>
  )
}

export default Home