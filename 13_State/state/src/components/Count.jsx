import { useState } from "react";

function Count() {
  
  const [state, setState] = useState(0);

  function increment() {
    setState((prev) => {
      return prev + 1;
    }); // prev is a by default parameter of setState that contains the previous state
  }

  return (
    <>
      <h1>{state}</h1>
      <button onClick={increment}>Increment</button>
    </>
  );
}

export default Count;
