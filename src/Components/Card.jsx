import React from 'react'

const Card = ({note}) => {
  return (
    <div className='border rounded-sm '>
        <h3>{note?.title}</h3>
        <p>{note?.description}</p>
    </div>
  )
}

export default Card