import React from 'react'
import { BrowserRouter , Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Watchlist from './pages/Watchlist'
import Navbar from './Components/Navbar'
import WatchListProvider from './Context/WatchListContext'

const App = () => {
  return (
    <WatchListProvider> 
    <BrowserRouter>
       <Navbar/>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/watchlist' element={<Watchlist/>}></Route>
       </Routes>
    </BrowserRouter>
    </WatchListProvider>
  )
}

export default App