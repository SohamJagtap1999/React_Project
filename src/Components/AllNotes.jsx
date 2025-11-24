import React from 'react'
import Card from './Card'
const AllNotes = ({notes}) => {
  return (
    <div className='flex flex-wrap gap-7 justify-center mt-10'>
      {notes.map((note)=>{
        return(
          <div className='rounded-sm bg-white/30 backdrop-blur-md shadow-sm
    hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]
    transition duration-300'>
            <h3 className='mb-4 text-2xl font-bold tracking-tight text-heading md:text-2xl lg:text-2xl'>{note.title}</h3>
            <p className='text-lg font-normal text-body lg:text-xl w-70 h-30'>{note.description}</p>
          </div>
        )
      })}
    </div>
  )
}

export default AllNotes