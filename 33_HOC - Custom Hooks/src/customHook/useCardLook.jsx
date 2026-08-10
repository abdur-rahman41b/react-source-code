import React from 'react'

function useCardLook( WrappedComponent ) {
  return (props) => {
    return (
      <div className="w-xs bg-green-800 rounded-lg p-6 shadow-lg shadow-orange-200 hover:shadow-md  transition-all duration-300">
        <WrappedComponent {...props} />
      </div>
    )
  }
}

export default useCardLook
