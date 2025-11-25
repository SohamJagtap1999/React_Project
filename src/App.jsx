import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import  FirstComponent from './Components/FirstComponent'
import AllNotes from './Components/AllNotes'
// import Navbar from './Components/Navbar'

function App() {
  
  const [notes,setNotes] = useState([]);
  return (
    <>
      {/* <Navbar /> */}
      <FirstComponent setNotes={setNotes} notes ={notes}/>
      {notes.length === 0 && (
          <p className='text-center font-semibold'>No notes available. Please add a note.</p>
        )}
      <AllNotes notes={notes} setNotes={setNotes}></AllNotes>
    </>
  )
}

export default App
