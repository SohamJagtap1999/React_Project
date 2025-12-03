import React from 'react'

const Cards = ({key,movie}) => {
  return (
    <div className=' w-60  mt-15 hover:scale-105 hover:shadow-10 duration-200'>
      <div className='aspect-square w-full overflow-hidden'>
          <img className='rounded-t-lg ' src={movie.image}></img>
      </div>
        
        <div className='h-40 p-5 bg-white/50 rounded-b-lg'>
              <h1>Movie Name :{movie.Title}</h1>
              <p>Description :{movie.description}</p>
              <p>Genra : {movie.Genra}</p>
              <p>Rating : {movie.Rating}</p>
        </div>
    </div>
  )
}

export default Cards