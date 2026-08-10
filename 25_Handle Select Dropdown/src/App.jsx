import { useState } from "react"
import Languages from "./components/Languages"
import DependentSelect from "./components/DependentSelect"

function App() {

  const [paymentMode, setPaymentMode] = useState('')

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center bg-neutral-300">

      <select value={paymentMode} onChange={(e) => { setPaymentMode(e.target.value) }} className="border rounded p-2 outline-none bg-orange-200">
        
        <option value="">---Select Payment Mode---</option>
        <option value="bkash">Bkash</option>
        <option value="card">Card</option>
        <option value="cod">COD</option>

      </select>

      <br />
      <br />

      {/* render options with map */}
      <Languages />

      <br />
      <br />

      <DependentSelect />

    </div>
  )
}

export default App
