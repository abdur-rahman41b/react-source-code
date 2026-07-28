
import './App.css'

function App() {

  // this function receives all the click events as a event obj parameter
  // function testing(event) {
  //   // console.log(event.target) // target is the element that triggered the event
  //   // console.log(event.target.value)
  //   // console.log('testing ...')

  //   setTimeout(() => {
  //     console.log(event.target.value)
  //   }, 1000);

  // }

  // function handleInputBox() {
  //   console.log('input has seen a change.')
  // }


  function testing(name) {
    console.log(`Hello, ${name}`)
  }



  // Prevent Default & Stop Propagation (stop event from reloading the page)
  function submit(event) {
    // event.preventDefault() // stop the event from reloading the page
    // console.log('form submitted')
  }
  function parentClickHandle() {
    console.log('parent clicked')
  }
  function childClickHandle(e) {
    e.stopPropagation() // this will event bubbling( event going child to parent)
    console.log('child clicked')
  }



  return (
    <>
      {/* <h1 className="bg-red-500">Hello Abdur Rahman</h1>
      <button
        onClick={function greet() {
          alert("Clicked");
        }}
      >
        Click Me
      </button>


      <input type="text" className='border px-2' placeholder='enter name...' onChange={handleInputBox} />




      <form action="" onSubmit={handleInputBox}>
        <input type="text" placeholder='type' className='border' />
        <button>Submit</button>
      </form> */}



      {/* Accessing the Event Object */}
      {/* <button onClick={testing}>Click</button> */}

      {/* <input type="text" placeholder='type' className='border' onChange={testing} /> */}

      

      {/* SyntheticEvent */}
      {/* <input type="text" placeholder='type' className='border' onChange={testing} /> */}


      {/* Passing Arguments to Handlers */}
      {/* <button onClick={testing('Abdur Rahman')}>Click</button> // this will call the function without being clicked, so pass function as reference */}
      {/* <button onClick={() => testing('Abdur Rahman')}>Click</button> */}



      {/* Prevent Default & Stop Propagation */}
      {/* <form onSubmit={submit} action="">
        <input type="text" placeholder='type' className='border' />
        <button>Submit</button>
      </form> */}
      <div onClick={parentClickHandle} className='bg-red-500 p-10'>
        Parent
        <button onClick={childClickHandle}>
          Child
        </button>
      </div>
    </>
  );
}

export default App
