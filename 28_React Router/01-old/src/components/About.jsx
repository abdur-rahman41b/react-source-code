import React from 'react'

import { Outlet } from 'react-router-dom';


function About() {
  return (
    <>
      <div className="h-screen flex flex-col justify-center items-center text-white bg-amber-800">
        <Outlet />
        <h1>About</h1>
      </div>
      <Outlet />
    </>
  );
}

export default About
