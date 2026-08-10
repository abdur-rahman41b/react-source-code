import React, { useState } from 'react'

function MultiRadioBtn() {

  const [gender, setGender] = useState('female')
  const genders = ['male', 'female', 'other']

  return (
    <>
      {genders.map((item) => {
        return (
          <label htmlFor={item} key={item}>
            <input
              type="radio"
              id={item}
              name="gender"
              value={item}
              checked={gender === item}
              onChange={(e) => setGender(e.target.value)}
            />
            {item}
          </label>
        );
      })}
    </>
  )
}

export default MultiRadioBtn
