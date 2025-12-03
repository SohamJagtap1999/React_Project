import React from 'react'
import Nav from '../Components/Nav'
import Footer from '../Components/Footer'
import Moviedata from '../lib/MovieData.js'
import Cards from '../Components/Cards.jsx'
const Movies = () => {
  return (
    <div>
        <Nav />
        <div className=' flex flex-wrap justify-center gap-10 mx-30 mb-60'>
          {
            Moviedata.map((movie) => 
                <Cards key ={movie.id} movie = {movie} />
            )
          }
        </div>
        <Footer />
    </div>
  )
}

export default Movies