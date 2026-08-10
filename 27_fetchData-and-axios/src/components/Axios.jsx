import axios from 'axios'
import { useEffect, useState } from 'react';

function Axios() {

  const [users, setUsers] = useState([])
  const [formDetails, setFormDetails] = useState({
    name: '',
    age: ''
  })

// ⚠️☑️ simple example
  // const fetchData = async () => {
  //   const data = await axios.get('https://jsonplaceholder.typicode.com/users')
  //   console.log(data)
  // }

  const handleChange = (e) => {
    // name = input name
    // value = whatever the user types in the input
    const { name, value } = e.target
    
    setFormDetails((prevDetails) => {
      return {
        ...prevDetails, // I want to keep the previous state as it is, and I want to add a new key value pair
        [name]: value // I want to make key value pair where input name is key and user input is value
      }
    })
  }

  // https://699b25b0377ac05ce28f945d.mockapi.io/users

  // const config = {
  //   url: "/users",
  //   baseURL: "https://699b25b0377ac05ce28f945d.mockapi.io",
  // };

  const fetchData = async () => {
    const response = await axios({
      url: 'https://699b25b0377ac05ce28f945d.mockapi.io/users',
      
      // send data to the server while fetching data
      // params: {
      //   id: 2 // this will help to get specific data from the server
      // }
    });
    setUsers(response.data) // response.data is the data that we get from the API
  }

  const postData = async () => {
    await axios({
      url: 'https://699b25b0377ac05ce28f945d.mockapi.io/users',
      method: 'post',
      data: formDetails // passing the form details to the server
    });
    setFormDetails({ name: '', age: '' })
    fetchData()
  }


  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <h1>Axios</h1>
      <p>is a popular JS library for making HTTP requests from both the browser and node.js, simplifying communication with servers to fetch or send data</p>
      <p className='font-bold text-red-500'>run: npm i axios</p>

      <br /><br />

      <input
        type="text"
        placeholder='Enter name...'
        name='name'
        value={formDetails.name}
        onChange={handleChange}
        className='border p-2 mr-2 rounded outline-none' />
      
      <input
        type="number"
        placeholder='Enter age...'
        name='age'
        value={formDetails.age}
        onChange={handleChange}
        className='border p-2 mr-2 rounded outline-none' />
      <button onClick={postData}>Post Data</button>

      {users.map((userDetails) => { 
        return (
          <div key={userDetails.id} className='bg-gray-500 p-4 rounded mb-4'>
            <p>Name: {userDetails.name}</p>
            <p>age: {userDetails.age}</p>
            <button>Edit</button>
          </div>
        )
      })}
    </>
  )
}

export default Axios
