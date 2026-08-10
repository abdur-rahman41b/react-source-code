import React, { useState } from 'react'

function SingleControlledRadioBtn() {

  const [gender, setGender] = useState('male')

  return (
    <>
      <label htmlFor="male">
        <input
          type="radio"
          id="male"
          name="gender"
          value={"male"}
          checked={gender === "male"}
          onChange={(e) => setGender(e.target.value)}
        />
        Male
      </label>

      <br />

      <label htmlFor="female">
        <input
          type="radio"
          id="female"
          name="gender"
          value={"female"}
          checked={gender === "female"}
          onChange={(e) => setGender(e.target.value)}
        />
        Female
      </label>

      <br />

      <label htmlFor="other">
        <input
          type="radio"
          id="other"
          name="gender"
          value={"other"}
          checked={gender === "other"}
          onChange={(e) => setGender(e.target.value)}
        />
        Other
      </label>

      
    </>
  );
}

export default SingleControlledRadioBtn
