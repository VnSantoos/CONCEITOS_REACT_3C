import { useState } from 'react'
import './App.css'

function App() {
  const [carro, setCarro] = useState('BMW')

 function trocarDeCarro() {
  setCarro("skyline_r34")
}

  return (
    <>
    <h1>{carro}</h1>
    <button onClick={trocarDeCarro}>trocar de carro</button>
    </>
  )
}
export default App
