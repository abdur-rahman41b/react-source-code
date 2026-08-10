import React, { useEffect, useRef, useState } from 'react'

function Understanding() {
  const [count, setCount] = useState(0); // when state change the component will re-render
  const countRef = useRef(0); // useRef doesn't re-render the component,

  const handleIncrement = () => {
    // setCount(count + 1)
    countRef.current += 1;
    console.log(countRef.current);
  };

  // whenever we will make some changes in the state the component will re-render and useEffect will run
  useEffect(() => {
    console.log(count);
    console.log("re render hoyeche");
  });

  return (
    <>
      {/* <h1>{countRef.current}</h1> // useRef doesn't re-render the component, that's why it can't show the updated value */}
      <h1>{count}</h1>
      <button onClick={handleIncrement}>Increment</button>
    </>
  );
}

export default Understanding;
