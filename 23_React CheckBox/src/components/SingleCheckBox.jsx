import React, { useState } from 'react'

function SingleCheckBox() {
  const [isChecked, setIsChecked] = useState(true)

  const onChange = (e) => {
    setIsChecked(e.target.checked) // toggle the checkbox state (false -> true or true -> false)
  }
  
  
  return (
    <>
      <label htmlFor="trm" className='select-none'>
        <input
          type="checkbox"
          id="trm"
          checked={isChecked} // make it controlled checkbox with state
          onChange={onChange} // toggle the checkbox state on change
        />
        Terms and Conditions
      </label>
    </>
  )
}

export default SingleCheckBox
