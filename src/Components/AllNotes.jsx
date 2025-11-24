import {useState} from 'react'
import Card from './Card'
const AllNotes = ({notes,setNotes}) => {
  //const [isEmpty,setisEmpty] = useState(false)

  // const CloseModel = () => {
  //   setisEmpty(false)
    
  // }
  //if (!isEmpty) return null;
  const deleteNote = (id)=>{
      setNotes(notes.filter((note) => note.noteId !== id))
  }

  return (
    <div className='flex flex-wrap gap-7 justify-center mt-5'>
      {notes.map((note)=>{
        return(
          <div className='rounded-md bg-white/30 backdrop-blur-md shadow-sm
    hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]
    transition duration-300 p-5'>
            <div className='p-5'>
              <h3 className='mb-4 text-2xl font-bold tracking-tight text-heading md:text-2xl lg:text-2xl'>{note.title}</h3>
              <p className='text-lg font-normal text-body lg:text-xl '>{note.description}</p>
            </div>
            
            <div className='flex justify-center gap-5'>
                <button className='bg-green-400 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md mb-5 justify-end w-25'>Edit</button>
                <button onClick={()=> deleteNote(note.noteId)} className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md mb-5 justify-end w-25'>Close</button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AllNotes