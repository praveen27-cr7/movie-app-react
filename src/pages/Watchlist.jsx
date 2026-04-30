import React, { useContext, useState } from 'react'
import GenreFilter from '../Components/GenreFilter'
import { WatchListContext } from '../Context/WatchListContext'
import Moviiecard from '../Components/Moviiecard'

const Watchlist = () => {

   const { watchList, genres } = useContext(WatchListContext)
   const [search, setSearch] = useState('')
   const [selectedGenre, setSelectedGenre] = useState('')

   const filteredMovies = watchList.filter(movie => movie.title.toLowerCase().includes(search.toLowerCase())).filter((movie) => (
    selectedGenre === '' || movie.genre_ids.includes(parseInt(selectedGenre))
   ))
 

  return (
    <div>
      <input type="text" placeholder='Search movies...' 
      className='p-2 w-3/4 md:w-1/2 border rounded-lg border-gray-700 bg-gray-800 bg-opacity-60 backdrop-blur-md text-white fixed top-16 left-1/2 transform -translate-x-1/2 focus:outline-none z-10'
      onChange={(e) => setSearch(e.target.value)}/>

      <div className='mt-32 flex justify-center'>

        <GenreFilter genres={genres} selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16 p-4">
        {filteredMovies.map((movie, index) => (
          <Moviiecard key={index} movie={movie}/>
        ))}
      </div>
    </div>
  )
}

export default Watchlist