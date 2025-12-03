import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <div className='text-center p-20 mx-100'>
        <h1 className='text-white text-5xl font-bold'>Unlimited movies, shows, and more</h1>
        <h1 className='text-white text-lg mt-10'>Click Get Start to begin watching your favorite movies.</h1>
        
      <Link to='/movies'><button type="button" className="inline-flex items-center rounded-md mt-10 text-white text-xl bg-red-700 hover:bg-red-800 box-border border border-transparent  shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        Get Start
        <svg class="w-7 h-6 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 12H5m14 0-4 4m4-4-4-4" />
        </svg>
        
        
      </button>
      </Link>
    </div>
  )
}

export default HeroSection