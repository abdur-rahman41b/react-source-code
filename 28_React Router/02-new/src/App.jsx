import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Help from './components/Help'
import Layout from './components/Layout'


function App() {

  const rou = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/about',
          element: <About />,
          loader: () => {
            return fetch('https://jsonplaceholder.typicode.com/users')
          }
          // children: [
          //   {
          //     path: 'a1',
          //     element: <h1>A1</h1>
          //   }
          // ]
        },
        {
          path: '/contact',
          element: <Contact />
        },
        {
          path: '/contact/:id', // dynamic route (params)
          element: <Contact />
        },
        {
          path: '/help',
          element: <Navigate to="/"  replace/>
        }
      ]
    }
  ])
  

  return (
    <>
      <RouterProvider router={rou} />
      {/* <Navbar /> */}
    </>
  )
}

export default App
