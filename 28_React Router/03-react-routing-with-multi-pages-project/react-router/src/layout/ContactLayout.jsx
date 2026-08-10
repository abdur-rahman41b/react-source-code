import { Outlet } from "react-router-dom"
import Contact from "../pages/Contact"

function ContactLayout() {
  
  return (
    <div>
      <Contact />
      <Outlet /> {/* This is where the nested routes will be rendered. Outlet is a special component provided by React Router that will render the nested routes */}
    </div>
  )
}


export default ContactLayout
