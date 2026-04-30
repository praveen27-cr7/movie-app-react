import { useState, createContext } from "react";
import { useEffect } from "react";
import axios from "axios";

const WatchListContext = createContext();



const WatchListProvider = ({children}) => {
  const [watchList, setWatchList] = useState(() => {
    const savedWatchList = localStorage.getItem('watchList')
         return savedWatchList ? JSON.parse(savedWatchList) : []
  });
  const [genres, setGenres] = useState([])

  const apiKey = import.meta.env.VITE_API_KEY
  
  useEffect(() => {
    localStorage.setItem('watchList', JSON.stringify(watchList))
  }, [watchList])

  useEffect(() => {

    axios(`https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`)
    .then((res) => setGenres(res.data.genres || []))
    .catch((err) => console.log(err))
 }, [apiKey])

 const toggleWatchList = (movie) => {
    const index = watchList.findIndex(item => item.id === movie.id)

    if(index === -1){
        setWatchList([...watchList, movie])
    }
    else{
        setWatchList(watchList.filter(item => item.id !== movie.id))
    }
  }

  return(

    <WatchListContext.Provider value={{ watchList, setWatchList, toggleWatchList, genres }}>
         {children}
    </WatchListContext.Provider>
  )
}

export default WatchListProvider
export { WatchListContext }