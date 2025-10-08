import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='card'>
     <img src="/favorite.jpg" alt="" />
<h3 className='sty'>Name:   Semovita and egusi soup</h3>
<h3 className='sty1'>Description:    Swallow food</h3>
<button className='sty2'>Buy now</button>
     </div>
    </>
  )
}

export default App
