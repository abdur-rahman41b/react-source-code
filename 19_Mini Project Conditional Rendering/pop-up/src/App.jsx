import { useState } from 'react'

function App() {

  const [popUp, setPopUp] = useState(false)

  const [state, setState] = useState('')
  
  const handleClick = (event) => {
    setState(event.target.innerText)
    setPopUp(true)
  }
    

  return (
    <>
      <div className="h-screen w-full bg-neutral-900 text-white flex justify-center items-center gap-5">
        <button
          onClick={handleClick}
          className="border border-neutral-500 active:border-neutral-400 px-4 py-2 rounded-md "
        >
          Delete
        </button>
        <button
          onClick={handleClick}
          className="border border-neutral-500 active:border-neutral-400 px-4 py-2 rounded-md "
        >
          Edit
        </button>
      </div>

      {popUp && (
        <div className="h-screen w-full absolute flex justify-center items-center bg-neutral-900 text-white top-0 left-0">
          <div className="w-[70%] lg:w-[40%] h-60 shrink-0 mx-auto flex items-center justify-center flex-col bg-neutral-800 p-4 gap-2 rounded-lg text-center">
            <h1 className="text-2xl font-medium">⚠️ {state}</h1>
            <p className="mb-2">
              Are you sure you want to <span className="lowercase"> {state}</span>{" "}
              this?
            </p>
  
            <div className="flex justify-center gap-6">
              <button className="bg-red-500 px-3 py-1 rounded-md border border-transparent active:border-white cursor-pointer">
                No
              </button>
              <button className="bg-green-600 px-3 py-1 rounded-md border border-transparent active:border-white cursor-pointer">
                Yes
              </button>
            </div>
          </div>
  
          <button onClick={() => setPopUp(false)} className="border rounded p-2 active:border-blue-700 absolute top-4 right-4 cursor-pointer">
            ❌
          </button>
        </div>
      )}
    </>
  );
}

export default App
