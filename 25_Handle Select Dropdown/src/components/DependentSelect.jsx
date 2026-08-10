import React, { useState } from 'react'

function DependentSelect() {

  // Dependent Select (Cascading Select)

  const [selectedCountry, setSelectedCountry] = useState('')
  const [selectedCity, setSelectedCity] = useState('')

  const data = {
    Bangladesh: ['Dhaka', 'Chittagong', 'Khulna', 'Rajshahi', 'Sylhet'],
    India: ['Delhi', 'Mumbai', 'Chennai', 'Kolkata', 'Bangalore'],
    USA: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'],
    UK: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow'],
    Canada: ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa']
  }

  return (
    <div>

      {/* select country */}
      <select value={selectedCountry} onChange={(e) => {
        setSelectedCountry(e.target.value)
        setSelectedCity('') // reset city when country changes
      }} className='border p-2 bg-blue-200'>
        <option value="">---Select Country---</option>
 
        {Object.keys(data).map((country, idx) => {
          return (
            <option
              key={idx}
              value={country}
            >{country}</option>
          )
        })}
      </select>

      <br />
      <br />

      {/* select city */}
      {selectedCountry && (
        <select value={selectedCity} onChange={(e)=> {setSelectedCity(e.target.value)}} className='border p-2 bg-green-200'>
          <option value="">---Select City---</option>

          {data[selectedCountry].map((city, idx) => {
            return (
              <option
                key={idx}
                value={city}
              >{city}</option>
            )
          })}
        </select>
      )}

      <br />
      <br />

      {/* display selected city & country */}
      {selectedCity && (
        <div className='text-xl font-bold'>
          You have selected: {selectedCity}, {selectedCountry}
        </div>
      )}
      
    </div>
  )
}

export default DependentSelect
