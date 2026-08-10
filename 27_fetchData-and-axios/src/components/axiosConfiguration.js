import axios from "axios"

/* These are the available config options for making requests */
axios(config)

const config = {
  url: "./users", // url endpoint
  method: "get", // ❌ no need to mention // default is get  // get, post, put, patch, delete
  baseURL: "https://some-domain.com/api/", // ❌ no need to mention // base url for all requests
  params: {
    // ❌ no need to mention
    id: 1,
  },
  data: {
    // ❌ no need to mention
    name: "John Doe",
    age: 30,
  },
  responseType: "json", // ❌ no need to mention // default is json
  timeout: 5000, // ❌ no need to mention // timeout by default is 0, which means no time limit.
  headers: {
    // some headers are also by default set, so you don't need to mention such headers (you can see in browser network tab)
    "Content-Type": "application/json", // ❌ no need to mention
    Accept: "application/json",
  },
};

// Only the url is required. Requests will default to GET if method is not specified.