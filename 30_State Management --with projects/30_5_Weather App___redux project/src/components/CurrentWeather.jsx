import React from 'react'
import { useSelector } from 'react-redux';

function CurrentWeather() {

  const {current, loading, error} = useSelector((state) => state.weatherDetails)

  if (loading) {
    return <div className='pt-10 text-green-600'>Loading.......</div>
  }
  if (error) {
    return <div className='pt-10 text-red-600'>*** Error ***</div>
  }
  if (!current) {
    return null
  }

  return (
    <div className="card bg-neutral text-neutral-content w-96">
      <div className="card-body items-center text-center">
        <h2 className="card-title">{current.name}</h2>
        <p className='flex items-center'>
          Temperature: <span className='text-2xl pl-2'>{Math.round(current.main.temp - 273.15)} °C</span>
        </p>
        <p>Humidity: {current.main.humidity}%</p>
        <p>Weather: {current.weather[0].main}</p>
      </div>
    </div>
  );
}

export default CurrentWeather
