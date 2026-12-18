import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'
import Card from './components/Card'
import PasswordGen from './components/PasswordGen'
import CurrencyConvertor from './components/CurrencyConvertor'
// import {Home} from './components/Home/Home'
import Home from './components/Home/Home'
import MainTemplate from './components/MainTemplate'
import { RouterProvider, createBrowserRouter } from 'react-router'
import TodoList from './components/TodoApp/TodoList'


function App() {
  // const [count, setCount] = useState(0)

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainTemplate />,
    children: [
      {
        path: "",
        element: <Home />
      },
      {
        path: "/currency-convertor",
        element: <CurrencyConvertor />
      },
      {
        path: "/password-generator",
        element: <PasswordGen />
      },
      {
        path: "/card-component",
        element: <Card />
      },
      {
        path: "/todo",
        element: <TodoList />
      }
    ]
  }
])

  return (
    <>
      <RouterProvider router={router} />

    </>
  )
}

export default App
