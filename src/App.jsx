import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='title1'>¡Bienvenido a mi primera aplicación React!</h1>
      <h1 className='title2'>Lista de cosas por hacer:</h1>
      <ul className='lista'>
        <li>Aprender React</li>
        <li>Practicar con Vite</li>
        <li>Construir proyectos increibles</li>
      </ul>
    </>
  )
}

export default App
