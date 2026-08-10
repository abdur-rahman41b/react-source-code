import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeDeletePopup } from "../../store/features/popup/popup.slice";
import { deleteEmployees } from "../../store/features/employee/employee.thunk";

function DeletePopup() {

  const dispatch = useDispatch();
  const deletePopup = useSelector((state) => state.popup.deletePopup);
  const closeDltPopup = () => {
    dispatch(closeDeletePopup());
  }

  const handleConfirmation = async () => { 
    await dispatch(deleteEmployees(deletePopup));
    dispatch(closeDeletePopup());
  }

  if (!deletePopup) return null;

  return (
    <div className="fixed w-full h-full top-0 left-0 bg-black/80 z-50 flex
    items-center justify-center"
    >
      <div className="card bg-base-200 text-neutral-content w-96 py-2">
        <div className="card-body items-center text-center">
          <h2 className="card-title text-red-400">Delete !!</h2>
          <p>Are you sure you want to delete?</p>
          <div className="card-actions justify-end pt-4">
            <button
              className="btn btn-outline btn-error"
              onClick={handleConfirmation}
            >Yes</button>
            <button className="btn btn-soft btn-success" onClick={closeDltPopup}>
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeletePopup;
