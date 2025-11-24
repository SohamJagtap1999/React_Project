
import React, { useState } from 'react'

const FirstComponent = ({notes,setNotes}) => {

  const [title,setTitle] = useState('');
  const [description,setDescription] = useState('');

  console.log("Title:",title)
  console.log("Description:",description)

  const handleAddNote = () => {
      if(title === '' || description === '')
      {
        alert("Enter the Title and Description to process")
      }
      else{
      const Note = {
        "noteId" : Date.now(),
        "title" : title,
        "description" : description
      }

      setNotes([...notes,Note]);

      setTitle("")
      setDescription("")
    }
      
  }
  console.log(notes);
  return (
    <div>
    <div className='block mx-auto my-10 bg-gray-90 bg-white/30 backdrop-blur-md rounded-lg w-100 h-70  p-4 w-64 rounded-lg shadow-sm
    hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]
    transition duration-300'>
      <div className='flex  flex-col p-5'>
        <input 
          type='text'
          id='title'
          value={title}
          placeholder="Title"
          className="input-h1 mb-5 h-15"
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
          }}
          onChange={(e)=>setTitle(e.target.value)}
        ></input>
        <textarea
          typeof=''
          id='description'
          value={description}
          placeholder="Description"
          className="input-h3 h-15" 
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
          }}
          onChange={(e)=>setDescription(e.target.value)}
        ></textarea>
      </div>
      <button
        className='block mx-auto bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md mb-10 justify-center w-25'
        onClick={handleAddNote}
      >Save</button>
    </div>
    </div>
  )
}

export default FirstComponent
