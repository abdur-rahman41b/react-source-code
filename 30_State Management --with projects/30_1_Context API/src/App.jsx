import './App.css'
import A from './components/A'
import B from './components/B'
import { useMyContext } from './MyContext'

function App() {

  const {count, setCount} = useMyContext()

  return (
    <div className='bg-blue-400 p-10'>
      <h1>{count}</h1>
      <p>App</p>
      <A />
      <B />

      <br /><br /><br />

      <p>1. Create Context -- const MyContext = createContext() in separate file.</p>
      <p>2. Provide Context -- MyContext.Provider ( value as props, children ) wrapping component inside parent file, in which you want to get data.</p>
      <p>3. Use Context -- const data = useContext(MyContext) in component.</p>
    </div>
  )
}

export default App
