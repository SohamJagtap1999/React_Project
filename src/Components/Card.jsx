import {useState} from 'react'

const Card = ({note,deleteNote,editNote}) => {
  const [isEdit, setisEdit] = useState(false)
  const [title, settitle] = useState(note?.title)
  const [description, setdescription] = useState(note?.description)

  const handleSave = () => {
        editNote(note.noteId, title, description);
        setisEdit(false);
        
    }
  
  return (
    <div className='rounded-md bg-white/30 backdrop-blur-md shadow-sm
    hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]
    transition duration-300 p-5'>
      {isEdit ? (
        <div className='flex  flex-col p-5'>
          <input
            type='text'
            id='title'
            value={title}
            placeholder="Title"
            className="input-h1 mb-5 h-15"
            onChange={(e) => settitle(e.target.value)}    
          ></input>
          <textarea
            type ='text'
            id='description'
            value={description}
            placeholder="Description"
            className="input-h3 h-15"
            onChange={(e) => setdescription(e.target.value)}
          ></textarea>
          </div>
          ) : ( 
              <div className='p-5'>
                <h3 className='mb-4 text-2xl font-bold tracking-tight text-heading md:text-2xl lg:text-2xl'>{note?.title}</h3>
                <p className='text-lg font-normal text-body lg:text-xl '>{note?.description}</p>
              </div>
           )
        } 
                
            <div>
               {isEdit ? ( 
                <div className='flex gap-4 mx-auto mt-4'> 
                        <button onClick={()=> handleSave()} className="bg-transparent hover:bg-gray-500 text-gray-700 font-bold hover:text-white py-2 px-4  border-3 border-gray-500 hover:border-transparent rounded-md mb-5 justify-end w-25">Save</button>
                        <button onClick={() => setisEdit(!isEdit)} className="bg-transparent hover:bg-red-300 text-red-400 font-bold hover:text-white py-2 px-4  border-3 border-red-400 hover:border-transparent rounded-md mb-5 justify-end w-25">Close</button>

                    </div>
               ) : ( 
                  <div className = 'flex justify-center gap-5'>
                      <button onClick={() => setisEdit(!isEdit)} className = 'bg-transparent hover:bg-green-300 text-green-400 font-bold hover:text-white py-2 px-4  border-3 border-green-400 hover:border-transparent rounded-md mb-5 justify-end w-25'>Edit</button>
                      <button onClick={() => deleteNote(note.noteId)} className='bg-transparent hover:bg-red-300 text-red-400 font-bold hover:text-white py-2 px-4  border-3 border-red-400 hover:border-transparent rounded-md mb-5 justify-end w-25'>Delete</button>
                </div>
               )} 
            </div>
            
            
    </div>
  )
}

export default Card