import React from 'react'
import { useNavigate } from 'react-router-dom'

function Contact() {
  const navigate = useNavigate();
  return (
    <>
      <h1 className='page-title'>Contact Page</h1>
      <button className='btn btn-info m-5' onClick={() => navigate('info')}>Info</button>
      <button className='btn btn-accent' onClick={() => navigate('contact_form')}>Form</button>
    </>
  )
}

export default Contact
