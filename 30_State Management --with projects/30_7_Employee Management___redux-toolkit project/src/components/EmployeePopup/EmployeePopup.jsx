import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { closeEmployeePopup } from '../../store/features/popup/popup.slice';
import { postEmployees } from '../../store/features/employee/employee.thunk';

function EmployeePopup() {

  const [formDetails, setFormDetails] = useState({
    profileUrl: "",
    name: "",
    email: "",
    bio: "",
    highlight: false,
  })

  const dispatch = useDispatch();
  const popup = useSelector((state) => state.popup.employeePopup);

  const closePopup = () => { 
    dispatch(closeEmployeePopup())
  }

  const handleInputChange = (e) => { 
    const { name, value } = e.target;
    setFormDetails({
      ...formDetails,
      [name]: value,
    })
  }
  
  const handleSubmit = async () => { 
    await dispatch(postEmployees(formDetails))
    dispatch(closeEmployeePopup())
  }


  if(!popup) return null;

  return (
    <div onClick={closePopup} className="fixed w-full h-full top-0 left-0 bg-black/80 z-50 flex
    items-center justify-center" >
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
      onClick={(e) => e.stopPropagation()}
      >
        <legend className="fieldset-legend">Employee Details</legend>

        <label className="label">Profile Url</label>
        <input 
          type="text" 
          className="input" 
          placeholder="Profile Url" 
          name="profileUrl"
          onChange={handleInputChange}
        />

        <label className="label">Name</label>
        <input
          type="text" 
          className="input" 
          placeholder="Name" 
          name="name"
          onChange={handleInputChange}
        />

        <label className="label">Email</label>
        <input 
          type="email" 
          className="input" 
          placeholder="Email" 
          name="email"
          onChange={handleInputChange}
        />

        <fieldset className="fieldset">
          <label className="fieldset-legend">Task</label>
          <textarea className="textarea h-24" placeholder="Do something...." name="bio" onChange={handleInputChange}></textarea>
        </fieldset>

        <button
          className="btn btn-neutral mt-4"
          onClick={handleSubmit}
        >Submit</button>
      </fieldset>
    </div>
  );
}

export default EmployeePopup
