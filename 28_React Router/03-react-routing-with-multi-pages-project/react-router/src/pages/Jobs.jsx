import axios from "axios";
import React from "react";
import { Link, useLoaderData } from "react-router-dom";

// 1. ADD THIS: This stops the warning and gives users a better experience
export function HydrateFallback() {
  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-lg font-medium text-gray-500 animate-pulse">
        Loading jobs...
      </p>
    </div>
  );
}

function Jobs() {
  const jobsData = useLoaderData();

  if (!jobsData || jobsData.length === 0) {
    return <p>No job openings available at the moment.</p>;
  }

  return (
    <div>
      {jobsData.map((job) => (
        <Link
          to={job.id} /* this will navigate to /jobs/:id route when clicked */
          key={job.id}
          className="block p-4 mb-4 rounded-md bg-amber-50 shadow-md shadow-neutral-400 hover:shadow-lg transition-shadow duration-300 ease-in-out"
        >
          <h2 className="text-xl font-semibold">{job.title}</h2>
          <p>
            <span className="text-gray-600">{job.company}</span> at{" "}
            <span className="text-green-800">{job.location}</span>
          </p>
          <p className="font-medium">{job.salary}</p>
        </Link>
      ))}
    </div>
  );
}

export default Jobs;

export const jobsLoader = async () => {
  const response = await axios.get("http://localhost:5000/jobs");
  // rightclick on data folder then open with integrated terminal and run json server with this command: npx json-server --watch db.json --port 5000  // without this data won't be fetched and you will get an error when try to access jobs page.
  if (response.status !== 200) {
    throw new Error("Failed to fetch jobs data");
  }
  return response.data;
};
