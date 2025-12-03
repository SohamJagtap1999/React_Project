import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className=' flex justify-center px-6 mt-10 mx-140 bg-black rounded-md '>
        <nav>
            <div className=' p-3 flex gap-10  text-white  '>
                <button className='hover:text-red-500 text  font-semibold'>
                    <Link to='/'>Home</Link>
                </button>
                <button className='hover:text-red-500 text font-semibold'>
                    <Link to='/movies'>Movies</Link>
                </button>
                {/* <button className='hover:text-red-500 text font-semibold'>
                    <Link to='/dashboard'>Dashboard</Link>
                </button> */}
                <button className='hover:text-red-500 text font-semibold'>
                    <Link to='/profile'>Profile</Link>
                </button>
            </div>
        </nav>
    </div>
  )
}

export default Nav