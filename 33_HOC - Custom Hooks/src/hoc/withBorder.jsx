
function withBorder( WrappedComponent ) {
  return () => {
    return (
      <div className="border border-gray-300 p-4">
        <WrappedComponent />
      </div>
    )
  }
}

export default withBorder
