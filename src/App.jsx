import { useState } from 'react'
import './App.css'
import Cadastro from './paginas/Cadastro'
import Login from './paginas/login'
import Usuario from './paginas/Usuarios'

function App() {
  const [tela, setTela] = useState('login')

 function trocarDeTela(pagina) {
 setTela(pagina)
}

const renderizar = () => {
  if (tela === 'Login'){
    return <Login/>

  } else if(tela === 'cadastro'){
    return <Cadastro/>

  } else if(tela === 'Usuario'){
    return <Usuario/>
  }
   else {
    return <Login/>
  }
}

  return (
    <>
    <button onClick={() => trocarDeTela('cadastro')}>Cadastro</button>
    <button onClick={() => trocarDeTela('login')}>Login</button>
    <button onClick={() => trocarDeTela('Usuario')}>Usuario</button>
    <hr />

    {renderizar()}
    </>

  )
}
export default App
