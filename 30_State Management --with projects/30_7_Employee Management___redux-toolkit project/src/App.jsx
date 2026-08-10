import Employee from './components/employee/Employee'
import EmployeePopup from './components/EmployeePopup/EmployeePopup'
import DeletePopup from './components/deletePopup/DeletePopup'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { useEffect } from 'react'
import { getEmployees } from './store/features/employee/employee.thunk'
import { useDispatch, useSelector } from 'react-redux'

function App() {

  const dispatch = useDispatch()
  useEffect(() => { 
    dispatch(getEmployees())
  },[])

  return (
    <div className="flex flex-col min-h-screen bg-base-100">
      <EmployeePopup />
      <DeletePopup />

      <Navbar />

      
      <div className='flex-1'>
        <Employee />
      </div>

      <Footer />
    </div>
  )
}

export default App
