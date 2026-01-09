import { useState,useEffect } from 'react'
import {obtenerPersonajes} from './services/api.js'
import './App.css'

function App() {

  const [personajes, setPersonajes] = useState(0);

  useEffect(()=> {
obtenerPersonajes().then(datos => {
//console.log(datos); 
setPersonajes(datos); 
}

)
  })

  return (
  <>

    </>
  )
}

export default App
