import React, { useState } from "react";

function FetchData() {
  const [data, setData] = useState(null);

  // ✅ fetching data with async await
  const fetchData = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json(); // convert data into readable format
    console.log(data);

    setData(data);
  };

  // ✅ fetching data with promise
  // const fetchData = async () => {
  //   fetch("https://jsonplaceholder.typicode.com/photos")
  //   .then((response) => response.json()) // convert data into readable format
  //   .then((data) => console.log(data)) // log the readable data
  // }

  return (
    <>
      <h1>Fetch Data</h1>

      <button onClick={fetchData}>Fetch Data</button>
    </>
  );
}

export default FetchData;
