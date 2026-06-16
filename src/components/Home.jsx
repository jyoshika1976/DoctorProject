import React from 'react'
import { useEffect,useState } from 'react'
import Doctorcard from './Doctorcard'
function Home({ newdoctor }) {
    const [doctors, setDoctors] = useState([])

    const[search,setSearch]=useState("")
    const[specialization,setSpecialization]=useState("")
function fetchdata(){
    let data=[
      {
        id: 1,
        name: "Teja",
        age: 26,
        gender: "Male",
        specialization: "Muscles",
        salary: 7000000,
      },

      {
        id: 2,
        name: "Sam",
        age: 26,
        gender: "Male",
        specialization: "Bones",
        salary: 4000000,
      },

      {
        id: 3,
        name: "Anu",
        age: 25,
        gender: "Female",
        specialization: "Heart",
        salary: 5000000,
      },
    ];
    setDoctors(data);
}

useEffect(()=>{
    if(newdoctor){
        setDoctors(prev=>[...prev,newdoctor])
    }
},[newdoctor]) 
                                      
useEffect(()=>{
    fetchdata()
},[])
const filterdarray=doctors.filter((val)=>{
return(
  val.name.toLowerCase().includes(search)
   && (specialization=="" || val.specialization==specialization)
)}) 
  return (

    <div>
<div className ='filters'>
  <input  value={search} onChange={(e)=>setSearch(e.target.value)} type="text" className="text-filed" placeholder="Search your doctor" />
  <select name="" id="" value={specialization} onChange={(e)=>setSpecialization(e.target.value)}>
    <option value=" ">Select Specialization</option>
    <option value="Muscles">Muscles</option>
    <option value="Bones">Bones</option>
    <option value="Heart">Heart</option>
  </select>

</div>
  
    <div className='doctorparent'>
        {filterdarray.length>0 ?(filterdarray.map((doctor)=>{
            return (
                <Doctorcard key={doctor.id} age={doctor.age} gender={doctor.gender} specialization={doctor.specialization} salary={doctor.salary} />

            )
        })) : <h1>No doctors to display</h1>}
    </div>
  </div>
  )
}

export default Home