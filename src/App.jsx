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
<h1 className='text-blue-500 text-6xl justify-center font-black'>lista de personajes</h1>
  <div className='flex flex-wrap justify-center items-center p-2 bg-emerald-500 gap-8 mt-8'>
{personajes.map(personajes => (

    <div  className='rounded-lg ' key={personajes.id} >
    <Link className='text-amber-50 text-2xl justify-center font-bold bg- hover:bg-sky-700' to={`/personaje/${personajes.id}`}>{personajes.name}</Link>
    <img  className ='rounded-3xl' src={personajes.image} alt={personajes.name}></img>
    </div>
  
))}
</div>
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
 <h1 className='text-blue-500 text-6xl justify-center font-mono'>Detalle de {detalle.name}</h1>
<div className='flex justify-center items.center bg-emerald-400 mt-8 rounded-3xl'>
 <div className='flex items-center gap-32'>
<div className='flex flex-col'>
<h1 className='text-amber-50 text-2xl justify-center font-bold'>{detalle.name}</h1>
<h2 className='text-amber-50 text-2xl justify-center font-bold'>{detalle.status}</h2>
<h2 className='text-amber-50 text-2xl justify-center font-bold'>{detalle.species}</h2>
</div>

<img className ='rounded-3xl' src={detalle.image} alt={detalle.name}></img>
</div> 
</div>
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
