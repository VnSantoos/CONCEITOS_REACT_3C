import { useState } from 'react'
import './App.css'

function App() {
  const [tela, setTela] = useState('login')

 function trocarDeTela(pagina) {
 setTela(pagina)
}

const renderizar = () => {
  
}

  return (
    <>
    <button onClick={trocarDeTela('cadastro')}>Cdastro</button>
    <button onClick={trocarDeTela('login')}>Cdastro</button>
    </>
  )
}
export default App
