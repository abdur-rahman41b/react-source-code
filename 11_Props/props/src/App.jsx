import Card from './components/Card'
import Comp from './components/Comp'
import Layout from './components/Layout'

function App() {

  let obj = {
    name: "Zisan",
    age: 22,
  }

  return (
    <>
      <div className='flex items-center justify-between gap-3 flex-wrap p-5'>
        {/* DATA passing from parent to child */}

        {/* <Card {...obj} /> // destructuring the object using spread operator */}
        <Card
          data={obj}
          content={
            <h1 className='text-xl font-medium'>Hello</h1>
          }
        />


        {/* passing children */}
        <Layout>
          <h1 className='text-2xl font-bold'>children</h1>
        </Layout>


        <Comp />
      </div>
    </>
  )
}

export default App
