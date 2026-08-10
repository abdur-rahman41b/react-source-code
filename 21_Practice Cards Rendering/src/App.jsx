import Card from './components/Card'
import data from './data.json'
function App() {

  return (
    <>
      <div className='w-[95%] mx-auto my-5 flex flex-col gap-5'>

        {data.map((phoneDetails, idx) => {
          return (
            <Card key={idx} phoneDetails={phoneDetails}/>
          )
        })}

      </div>
    </>
  )
}

export default App
