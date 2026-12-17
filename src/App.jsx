import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
import Card from './components/Card'
import PasswordGen from './components/PasswordGen'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      {/* CARD COMPONENT */}
      {/* <div className='flex gap-x-4'>
        <Card title="Card 1" />
        <Card title="Card 2" />
      </div> */}

      {/* PASSWORD GENERATOR */}
      <PasswordGen />
      {/* <div className='flex gap-x-4'>
        <input type="text" placeholder='Password' className='border border-gray-300 rounded-md px-4 py-2' />
        <button className='bg-blue-500 text-white px-4 py-2 rounded-md'>Copy</button>
      </div>
      <div className='flex gap-x-4'>
        <input type="range" min="4" max="20" className='border border-gray-300 rounded-md px-4 py-2' id="length" />
        <label htmlFor="length">Length 8</label>
      </div>
      <div className='flex gap-x-4'>
        <input type="checkbox" className='border border-gray-300 rounded-md px-4 py-2' id="numeric" />
        <label htmlFor="numeric">Include Numbers</label>
      </div>
      <div className='flex gap-x-4'>
        <input type="checkbox" className='border border-gray-300 rounded-md px-4 py-2' id="special" />
        <label htmlFor="special">Include Special Characters</label>
      </div> */}

    </>
  )
}

export default App
