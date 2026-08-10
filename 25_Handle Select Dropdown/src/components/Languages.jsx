import React, { useState } from 'react'

function Languages() {

  const [selectedLanguage, setSelectedLanguage] = useState('')

  const languages = ['JavaScript', 'Python', 'Java', 'C++', 'Go', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Rust', 'TypeScript', 'C#', 'Dart']

  return (
    <>
      <select value={selectedLanguage} onChange={(e) => { setSelectedLanguage(e.target.value) }} className="border rounded p-2 outline-none bg-green-200">
        
        <option value="">---Select A Programming Language---</option>

        {languages.map((language, idx) => {
          return (
            <option value={language} key={idx}>{language}</option>
          )
        })}
      </select>
      
    </>
  )
}

export default Languages
