import { useState,useEffect } from 'react'
import {obtenerPersonajes} from './services/api.js'
import './App.css'

function App() {
  const [personajes, setPersonajes] = useState([]);

  useEffect(()=> {
obtenerPersonajes().then(datos => {
console.log(datos.results); 
setPersonajes(datos.results); 
})
  },[])

  return (
  <>
{personajes.map(personajes => (

    <div key={personajes.id} >
    <h1>{personajes.name}</h1>
    <img src={personajes.image} alt={personajes.name}></img>
    </div>
  
))}
    </>
  )
}

export default App
