function Button({title}) {
  return (
    <button className="bg-blue-600 border border-blue-800 px-5 py-2 rounded-3xl text-white hover:opacity-95 hover:shadow-md shadow-blue-400 active:bg-orange-500 transition-all ease-in">{title}</button>
  )
}

export default Button
