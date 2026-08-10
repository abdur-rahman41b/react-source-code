import React, { useEffect } from 'react'
import Wrapper from '../components/Wrapper'
import { useNewsContext } from '../context/NewsContext';
import Loader from '../components/Loader';

function News() {
  const {news, setNews, fetchNews, loading} = useNewsContext()
  
  // load data on initial render
  useEffect(() => {
    (async () => {
      const data = await fetchNews()
      setNews(data.articles)
    })() // immediately invoke function
  }, [])

  if(loading) return <Loader />

  return (
    <Wrapper>
      <div className='grid max-[640px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
        {news.map((newsDetails, idx) => {
          if(!newsDetails?.urlToImage) return
          return (
            <NewsCard key={idx} details={newsDetails} />
          )
        })}
      </div>
    </Wrapper>
  );
}

const NewsCard = ({ details }) => {
  return (
    <div className="card bg-base-200 shadow-sm">
      <figure className="group relative w-full max-[560px]:h-32 h-37 overflow-hidden">
        {/* The Image */}
        <img
          className="aspect-video object-cover hover:scale-110 transition-all ease-out duration-200"
          src={details?.urlToImage}
          alt="News"
        />

        {/* The Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="text-white font-bold text-sm px-2 py-1 bg-black/30 rounded">
            Source: {details?.source.name}
          </span>
        </div>
      </figure>
      <div className="card-body">
        <h2 className="card-title line-clamp-2">{details?.title}</h2>
        <p className="line-clamp-3">{details?.description}</p>
        <div className="card-actions justify-end">
          <button onClick={() => window.open(details?.url, "_blank")} className="btn btn-outline btn-error cursor-pointer">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

export default News
