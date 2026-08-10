import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom';

function Navbar() {

  const navigate = useNavigate() // react router dom HOOK
  const isLoggedIn = false

  const handleClick = () => { 
    if(isLoggedIn) navigate('/about')
  }

  const arr = ['a', 'b', 'c', 'd']

  return (
    <>
      <div className="w-full flex justify-between bg-cyan-600 text-white p-4">
        <NavLink to="/" className={({isActive}) => isActive ? "text-red-900" : ""}>Home</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? "text-red-900" : ""}>About</NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? "text-red-900" : ""}>Contact</NavLink>
        <NavLink to="/help" className={({ isActive }) => isActive ? "text-red-900" : ""}>Help</NavLink>
        
        {arr.map((item) => {
          return (
            <NavLink
              to={`/contact/${item}`}
              key={item}
              className={({ isActive }) => (isActive ? "text-red-900" : "")}
            >
              {item}
            </NavLink>
          );
        })}

      </div>

      <button onClick={handleClick}  className="text-white p-4">
        Navigate to About
      </button>
    </>
  );
}

export default Navbar
