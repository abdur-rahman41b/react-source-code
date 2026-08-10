import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <>
      <div className="h-[10%] flex gap-10 items-center bg-cyan-500 text-2xl px-10">
        <img
          className="w-7"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRml1kyXsRIXJ06DQvTSc2MnCltXWQjjWP5Tg&s"
          alt="logo"
        />

        <Menu to="/" title="Home" />
        <Menu to="/products" title="Products" />
      </div>
    </>
  );
}

const Menu = ({ to, title}) => {
  return (
    <NavLink className={({isActive}) => isActive ? 'text-[tomato]' : ''} to={to}>{title}</NavLink>
  )
}

export default Navbar
