import React, { useState } from 'react'

function Card() {
  let array = [1, 2, 3, 4, 5]

  let object = {
    name: "John",
    age: 30,
    city: "New York"
  }


  const [arr, setArr] = useState(array)
  const [obj, setObj] = useState(object) // copy of object


  function change() {
    setObj((prev) => {
      return {
        ...prev,
        name: "mike"
      }
    })
  }



  return (
    <>
      {/* <h1>{arr}</h1> */}
      {/* <h2 className="text-3xl">{(obj.name = "mike")}</h2> */}
      {/* <h2 className="text-3xl">{object.name}</h2> */}

      <h1 onClick={change} className='bg-red-500 m-5'>{ obj.name }</h1>
    </>
  );
}

export default Card
