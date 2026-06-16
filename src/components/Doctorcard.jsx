import React from 'react'

function Doctorcard({name, specialization, gender}) {
    //props are the read only inputs used to pass information
    //to the child components-props is an object
  return (
    <div className='card'>
        <div><img width='100%' height='100%' src="https://cdn-icons-png.flaticon.com/512/387/387561.png" alt="" /></div>
         <h1>{name}</h1>
         <h3>{specialization}</h3>
         <p>{gender}</p>
         <button>Book Appointment</button>
    </div>
  )
}

export default Doctorcard