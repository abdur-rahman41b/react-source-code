import './App.css'
import ConditionalRendering from './ConditionalRendering';
import UserCard from './UserCard';

function App() {

  // normal array:-
  //let arr = ['apple', 'banana', 'cherry', 'date', 'elderberry'];


  // array of object:-
  // let arr = [
  //   { name: 'apple', color: 'red' },
  //   { name: 'banana', color: 'yellow' },
  //   { name: 'cherry', color: 'red' },
  //   { name: 'date', color: 'brown' },
  //   { name: 'elderberry', color: 'purple' }
  // ];


  // nested array:-
  // let arr = [
  //   ["html", "css", "JavaScript", "React"],
  //   ["mongoDB", "express js","Node js", "AWS"],
  // ];


  // component array of object:-
  let arr = [
    { id: 1, name: 'Alice', age: 17 },
    { id: 2, name: 'Bob', age: 34 },
    { id: 3, name: 'Charlie', age: 15 },
    { id: 4, name: 'Diana', age: 30 },
  ];

  return (
    <>
      {/* Normal Array Rendering */}
      {/* {arr.map((item, idx) => {
        return (
          <p>{item}</p>
        )
      })} */}

      
      {/* Array of Object Rendering */}
      {/* {arr.map((item, idx) => (
        <div key={idx} className='bg-amber-800 mb-2'>
          <p>{ item.name }</p>
          <p>{item.color}</p>
        </div>
      ))} */}


      {/* Nested Array Rendering */}
      {/* {arr.map((item, idx) => {
        return (
          <div key={idx} className='bg-amber-800 mb-2 p-2'>
            {item.map((subItem, subIdx) => (
              <p key={subIdx}>{subItem}</p>
            ))}
          </div>
        )
      })} */}

      
      {/* Component Object Rendering */}
      {/* {arr.map((user) => {
        return (
          <UserCard key={user.id} user={ user } />
        )
      })} */}



      {/* Conditional Component Rendering */}
      {arr.map((user) => {
        return (
          <ConditionalRendering key={user.id} user={ user } />
        )
      })}

    </>
  )
}

export default App
