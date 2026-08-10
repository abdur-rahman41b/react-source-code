import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom';

function Navbar() {


  return (
    <>
      <div className="w-full flex justify-between bg-cyan-600 text-white p-4">
        <NavLink to="/" className={({isActive}) => isActive ? "text-red-900" : ""}>Home</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? "text-red-900" : ""}>About</NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? "text-red-900" : ""}>Contact</NavLink>
        <NavLink to="/help" className={({isActive}) => isActive ? "text-red-900" : ""}>Help</NavLink>

      </div>

    </>
  );
}

export default Navbar
