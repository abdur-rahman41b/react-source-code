import React from 'react'
import { useParams } from 'react-router-dom'

function Contact() {

  const params = useParams()

  console.log(params)

  return (
    <div className="h-screen flex justify-center items-center text-white bg-red-900">
      <h1>Contact</h1>
    </div>
  );
}

export default Contact
