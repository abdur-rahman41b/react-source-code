import React from 'react'
import { Outlet, useLoaderData } from 'react-router-dom'



function About() {

  const data = useLoaderData()
  console.log(data)


  return (
    <> 
      <div className="h-screen flex justify-center items-center text-white bg-amber-800">
        <h1>About</h1>
      </div>

      {data.map((item) => {
        return <p key={item.id}>{item.name}</p>
      })}
    </>
  );
}

export default About
