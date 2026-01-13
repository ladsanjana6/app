import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Myapp from './Myapp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Myapp/>
      </div>
      
    </>
  )
}

export default App
