import React from 'react'
import { useParams } from 'react-router-dom'
  
function DetailedContact() {

  const params = useParams()

  console.log(params)

  return (
    <div className="h-screen flex justify-center items-center text-white bg-emerald-600">
      Detailed Contact: {params.id}
    </div>
  );
}

export default DetailedContact
