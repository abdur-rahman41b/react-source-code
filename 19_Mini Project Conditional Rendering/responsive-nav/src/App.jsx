import { useState } from "react";
import { RiMenu3Fill } from "react-icons/ri";

function App() {
  const [mobileView, setMobileView] = useState(false)


  return (
    <>
      <nav className="max-w-200 mx-auto flex justify-between items-center py-7 px-5 bg-[lightseagreen]  max-[640px]:p-5 ">
        
        <div className="text-6xl font-bold font-mono  max-[640px]:text-5xl">
          LOGO
        </div>

        <ul className="sm:flex gap-10 text-xl md:text-2xl hidden">
          <li className="link-fx">Home</li>
          <li className="link-fx">Service</li>
          <li className="link-fx">About</li>
        </ul>


        {/* mobile view */}

        <div className={`absolute top-0 right-0 ${mobileView ? 'translate-x-0' : 'translate-x-full'} transition-all duration-500  bg-green-800 w-50 h-screen flex flex-col sm:hidden`}>

          <button onClick={() =>setMobileView(false)} className="px-2 bg-red-500 absolute top-8 right-6 rounded active:bg-amber-500">X</button>

          <ul className="flex flex-col gap-4 mt-18 ml-10 text-xl">
            <li className="link-fx">Home</li>
            <li className="link-fx">Service</li>
            <li className="link-fx">About</li>
          </ul>
        </div>



        <div className="flex items-center gap-5">
          <span className="bg-amber-900 p-1 rounded cursor-pointer active:scale-95">🛒</span>

          <RiMenu3Fill onClick={()=> setMobileView(true)} className="max-[640px]:block hidden text-3xl cursor-pointer active:text-red-500" />
        </div>
        

      </nav>
    </>
  )
}

export default App
