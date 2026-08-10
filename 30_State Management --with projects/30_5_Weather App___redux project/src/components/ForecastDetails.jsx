import React from 'react'
import { useSelector } from 'react-redux'

function ForecastDetails() {

  const {forecast, loading, error} = useSelector(state => state.weatherDetails)

  if (error) {
    return <div className="pt-10 text-red-600">*** Error ***</div>;
  }
  if (!forecast) {
    return null;
  }

  return (
    <div className="card bg-neutral text-neutral-content w-96">
      <div className="card-body items-center text-center">
        <h2 className="card-title">4 Days Forecast Details</h2>
        {forecast.map((item, idx) => {
          return (
            <p key={idx}>
              • <span className="text-orange-600">Time:</span> {item.dt_txt} 
              <span className="text-green-600 pl-2">
                Temp: {Math.round(item.main.temp - 273.15)} °C
              </span>{" "}
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default ForecastDetails
