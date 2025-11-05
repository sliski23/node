import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'

function App() {
  const [akapit, setAkapit] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    if(akapit.length > 10){
      setError("Przekroczyłes ilość znaków");
    } else {
      setError(null);
    }
  },[])

  return (
    <>
      <h1>Hello react {akapit}</h1>

      <input onChange={(e) => setAkapit(e.target.value)}/>

      <p>{akapit}</p>

      <Header content={akapit}/>

      {error && <div style={{
        color: 'red'
      }}>{error}</div>}
    </>
  )
}

export default App
