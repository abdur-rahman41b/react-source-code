import axios from 'axios'
import React from 'react'
import { useLoaderData, useNavigate, useParams } from 'react-router-dom'

function JobDetails() {

  const jobDetails = useLoaderData()
  const navigate = useNavigate()

  return (
    <div>
      <h1 className="text-center text-2xl font-medium">Job Details Page</h1>
      <button onClick={() => navigate('/jobs')}  className="btn btn-outline btn-error">Go Back</button>
      <div className="mt-4 px-60">
        <h2 className="text-xl font-semibold">{jobDetails.title}</h2>
        <p>
          <span className="text-gray-600">{jobDetails.company}</span> at{" "}
          <span className="text-green-800">{jobDetails.location}</span>
        </p>
        <p className="font-medium">{jobDetails.salary}</p>
        <p className="text-gray-600">{jobDetails.description}</p>
        <button className="btn btn-primary mt-3">Apply Now</button>
      </div>
    </div>
  );
}

export default JobDetails


export const jobDetailsLoader = async ({params}) => {
  const {id} = params
  const response = await axios.get(`http://localhost:5000/jobs/${id}`)
  return response.data
}
