import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
import Card from './components/Card'
import PasswordGen from './components/PasswordGen'
import CurrencyConvertor from './components/CurrencyConvertor'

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
      {/* <PasswordGen checkIncludeNumbersId="include-numbers" checkIncludeSpecialCharsId="include-special-chars" /> */}

      
      {/* CURRENCY CONVERTOR */}
      <CurrencyConvertor />

    </>
  )
}

export default App
