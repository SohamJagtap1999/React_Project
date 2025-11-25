import {useState} from 'react'
import Card from './Card'
const AllNotes = ({notes,setNotes}) => {
 

  // const CloseModel = () => {
  //   setisEmpty(false)
    
  // }
  //if (!isEmpty) return null;
  const editNote = (id , title, description) => {

        console.log(title, description);
        setNotes(notes.map(note => {
            if(note.noteId === id){
                return {
                    ...note,
                    title: title,
                    description: description
                }
            }
            return note;
        }))
    // setNotes(prevNotes =>
    //   prevNotes.map(note =>
    //     note.noteId === id
    //       ? { ...note, title, description }  // update only this one
    //       : note                              // keep others as-is
    //   )
    //  );
    }

  const deleteNote = (id)=>{
      setNotes(notes.filter((note) => note.noteId !== id))
  }

  return (
    <div className='flex flex-wrap gap-7 justify-center mt-5'>
      {notes.map((note)=>{
        return(
          <div>
            <Card note = {note} deleteNote = {deleteNote} editNote = {editNote}/>
          </div>
        )
      })}
    </div>
  )
}

export default AllNotes