import { BrowserRouter, Routes, Route, Link,useParams } from 'react-router-dom';
import { useState,useEffect } from 'react'
import {obtenerPersonajes,obtenerDetalle} from './services/api.js'
import './App.css'

function Vista1() {
  const [personajes, setPersonajes] = useState([]);

  useEffect(()=> {
obtenerPersonajes().then(datos => {
setPersonajes(datos.results); 
})
  },[])

  return (
  <>
{personajes.map(personajes => (

    <div key={personajes.id} >
    <Link to={`/personaje/${personajes.id}`}>{personajes.name}</Link>
    <img src={personajes.image} alt={personajes.name}></img>
    </div>
  
))}
    </>
  )
}

function Vista2() {
  const { id } = useParams()
  const [detalle, setDetalle] = useState([]);

  useEffect(()=> {
    obtenerDetalle(id).then(detalle => {
    setDetalle(detalle); 
})
  },[id])

  return (
  <>

<h1>{detalle.name}</h1>
<h2>{detalle.status}</h2>
<h2>{detalle.species}</h2>
<h2>{detalle.type}</h2>

<img src={detalle.image} alt={detalle.name}></img>
    </>
  )
}

function App() {

  return (
  <>
 {/* Routes */}
      <Routes>
        <Route path="/" element={<Vista1 />} />
        <Route path="/personaje/:id" element={<Vista2 />} />
      </Routes>
    </>
  )
}



export default App
