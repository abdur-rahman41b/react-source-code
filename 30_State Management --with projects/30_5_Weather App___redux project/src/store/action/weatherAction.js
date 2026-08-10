import axios from "axios"
import { FETCH_CURRENT_SUCCESS, FETCH_FORECAST_SUCCESS, FETCH_WEATHER_ERROR, FETCH_WEATHER_PENDING, SET_CITY } from "../constants/weatherConstants"

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const fetchWeatherPending = () => { 
  return {
    type: FETCH_WEATHER_PENDING
  }
}

const fetchCurrentSuccess = (payload) => { 
  return {
    type: FETCH_CURRENT_SUCCESS,
    payload
  }
}

const fetchForecastSuccess = (payload) => { 
  return {
    type: FETCH_FORECAST_SUCCESS,
    payload
  }
}

const fetchWeatherError = (payload) => { 
  return {
    type: FETCH_WEATHER_ERROR,
    payload
  }
}

export const setCity = (city) => { 
  return {
    type: SET_CITY,
    payload: city
  }
}


// redux by default does not support async action, so we need to use thunk middleware to make it work
export const fetchWeather = (city) => {
  return async (dispatch) => {

    dispatch(fetchWeatherPending())

    try {
  
      const currentWeatherDetails = await axios(`https:api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`) 
      
      const forecastDetails = await axios(`https:pro.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}`)  
      
      dispatch(fetchCurrentSuccess(currentWeatherDetails.data))
      dispatch(fetchForecastSuccess(forecastDetails.data.list))

    } catch (error) {
      dispatch(fetchWeatherError('Something went wrong'))
    }
  }
}

// https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}

// https://api.weatherapi.com/v1/current.json?key=7251532e2ed64556aad102237252412&q=Dhaka&aqi=yes