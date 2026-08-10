import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { useEffect } from 'react'
import { fetchWeather } from './store/action/weatherAction'
import Search from './components/Search'
import CurrentWeather from './components/CurrentWeather'
import ForecastDetails from './components/ForecastDetails'

function App() {

  // use selector is used to get the state from the store, and use dispatch is used to dispatch the action to the store

  const city = useSelector(state => state.weatherDetails.city)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchWeather(city))
  }, [])

  return (
    <div className='p-10 flex flex-col items-center'>

      <Search />

      <br />

      <CurrentWeather />

      <br />

      <ForecastDetails />
      
    </div>
  )
}

export default App
