import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Help from './components/Help'
import DetailedContact from './components/DetailedContact'
import { Navigate } from 'react-router-dom'
import A1 from './components/A1'
import A2 from './components/A2'

function App() {

  console.log(window.history)

  return (
    <>
      {/* React Router is a client-side routing library that allows us to create a single-page application (SPA) */}

      {/* Users navigate between pages without refreshing the page. */}
      {/* Only the necessary content is updated/loaded when the user navigates to a new page. this improves performance and UX. */}
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />

        {/* nested routing */}
        <Route path='/about' element={<About />} >
          <Route path='a1' element={<A1 />} />
          <Route path='a2' element={<A2 />} />
        </Route>

        <Route path='/contact' element={<Contact />} />
        <Route path='/contact/:id' element={<DetailedContact />} />
        {/* <Route path='/help' element={<Help />} /> */}
        {/* redirect to home, when user navigates to /help */}
        <Route path='/help' element={<Navigate to="/" replace />} />
      </Routes>

      
    </>
  )
}

export default App
