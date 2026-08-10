import { useState } from 'react'

function ControlledComponent() {
  
  const [state, setState] = useState("")

  return (
    <div className="bg-gray-600 mb-2">
      <h1 className="text-2xl text-amber-500">Controlled Component</h1>
      <p>
        A controlled component is a form whose input field value is controlled
        by React's State.
      </p>
      <ul className="mb-5 text-green-400 text-left ml-4">
        <li>* Store input field value in state</li>
        <li>* Use onChange handler with input field</li>
        <li>* Value attribute attached with state</li>
      </ul>
      <input
        onChange={(event) => {
          return setState(event.target.value);
        }}
        type="text"
        value={state}
        placeholder="Type here..."
        className="border outline-none p-2 rounded"
      />

      <p>{state}</p>

      <br />

      <button
        onClick={() => {
          setState("");
        }}
      >
        Clear
      </button>
    </div>
  );
}

export default ControlledComponent
