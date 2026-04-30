import React from 'react'

const GenreFilter = ({ genres, setSelectedGenre }) => {
 

  return (
    <select name="genre" id="genre" className='p-2 border rounded-lg border-gray-700 bg-gray-800 bg-opacity-60 backdrop-blur-md text-white focus:outline-none'
    onChange={(e) => setSelectedGenre(e.target.value)}>
      <option value="">All Genres</option>
      {genres.map((genre) => {
        return <option value={genre.id} key={genre.id}>{genre.name}</option>
      })}
    </select>
  )
}

export default GenreFilter