// function Navbar(propsOrObject) {
//   return (
//     <div>
//       <h1>Navbar</h1>

//       <p>{JSON.stringify(propsOrObject)}</p>
//       <h2>{propsOrObject.title}</h2>
//       <h2>{propsOrObject.link}</h2>
//     </div>
//   )
// }
function Navbar({ data }) {
  return (
    <div>
      <Button data={data}/>
    </div>
  )
}

function Button({data}) {
  return (
    <button>{data}</button>
  )
}


export default Navbar