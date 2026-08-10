import React from 'react'

function ContactForm() {
  return (
    <form className='flex flex-col gap-4 max-w-[400px]' onSubmit={(e) => e.preventDefault()}> {/* prevent refresh on submit */}
      <input type="text" placeholder='Name' />
      <br />
      <input type="email" placeholder='Email' />
      <br />
      <textarea placeholder='Message' /> 
      <br />
      <button className='btn btn-primary' type='submit'>Submit</button>
    </form>
  )
}

export default ContactForm
