import { createContext, useContext, useState } from "react";
import api from "../config/axios";

// create context ------ const NewsContext = createContext()
// provide-------------- NewsContext.Provider
// use context --------- useContext()


const NewsContext = createContext()

const NewsContextProvider = ({ children }) => {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(false)
  const value = {
    news,
    setNews,
    fetchNews,
    loading
  }

  async function fetchNews(url= '/everything?q=bangladesh') {
    try {
      setLoading(true)
      
      const apiKey = import.meta.env.VITE_NEWS_API_KEY
      const response = await api.get(`${url}&apiKey=${apiKey}`);
      return response.data
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <NewsContext.Provider value={value}>
      {children}
    </NewsContext.Provider>
  )
}

const useNewsContext = () => {
  return useContext(NewsContext)
}

export {NewsContextProvider, useNewsContext}