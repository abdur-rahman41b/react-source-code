// this is a HOC (Higher Order Component) that takes a component as an argument and returns a new component with enhanced or additional behavior.

function withCardLook( WrappedComponent ) {
  return (props) => {
    return (
      <div className="w-xs bg-neutral-500 rounded-lg p-6 shadow-lg shadow-orange-200 hover:shadow-md  transition-all duration-300">
        <WrappedComponent {...props} />
      </div>
    );
  }
}

export default withCardLook
