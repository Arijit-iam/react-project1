import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import MainTemplate from './components/MainTemplate.jsx'
// import Home from './components/Home/Home.jsx'
// import { RouterProvider, createBrowserRouter } from 'react-router'

// const router = createBrowserRouter([
//     {
//       path: "/",
//       element: <MainTemplate />,
//       children: [
//         {
//           path: "",
//           element: <Home />
//         },
//         // {
//         //   path: "/currency-convertor",
//         //   element: <CurrencyConvertor />
//         // },
//         // {
//         //   path: "/password-generator",
//         //   element: <PasswordGen />
//         // },
//         // {
//         //   path: "/card-component",
//         //   element: <Card />
//         // }
//       ]
//     }

//   ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
