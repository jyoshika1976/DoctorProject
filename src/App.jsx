import React from 'react'
import Navbar from './components/Navbar'
import'./components/styles.css'
import Section from './components/section'
import Doctorcard from './components/Doctorcard'
import Addnewdoctor from './components/Addnewdoctor'
import { useState } from 'react'
function App() {
  let [count,setCount] =useState(0) 
  // function inc(){
  //   count++
  //   console.log(count)
  // }
  return (

    <div>
      {count}
      <button onClick={()=>setCount(count+1)}>inc</button>
      <Navbar/>
      <Section/>
    
      <div className="doctorparent">
        
      <Doctorcard name ='sumedh' specialization='Heart Specialist' gender='Male'/>
      <Doctorcard name ='Jyosh' specialization='Skin Specialist' gender='Female'/>
      <Doctorcard name ='krithika' specialization='Lungs Specialist' gender='Female'/>
      <Doctorcard name ='Radha' specialization='Orthocare Specialist' gender='Female'/>
      <Doctorcard name ='Krishna' specialization='Muscles Specialist' gender='Male'/>
      <Doctorcard name ='Samrat' specialization='Bones Specialist' gender='Male'/>


     </div>
     <Addnewdoctor/>
    </div>
  )
}

export default App