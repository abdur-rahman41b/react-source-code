import React, { useState } from 'react'
import Wrapper from './Wrapper';
import { useNewsContext } from '../context/NewsContext';

function Category() {

  const { setNews, fetchNews } = useNewsContext()
  
  const categories = ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology'];
  
  const handleClick = async (e) => { 
    const category = e.target.value
    const data = await fetchNews(`/everything?q=${category}`);
    setNews(data.articles)
    console.log(category)
    console.log(data)
  }
  
  return (
    <Wrapper>
      <div className='flex justify-center items-center gap-2 flex-wrap my-7'>
        {categories.map((category) => (
          <button className="btn btn-primary"
            onClick={handleClick}
            value={category}
            key={category}>{category.charAt(0).toUpperCase() + category.slice(1)}</button>
        ))}
      </div>
    </Wrapper>
  );
}

export default Category
