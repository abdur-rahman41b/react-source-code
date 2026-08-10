import { createBrowserRouter, createRoutesFromElements, Route, Routes, RouterProvider } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Footer from "./components/Footer"
import RootLayout from "./layout/RootLayout"
import ContactLayout from "./layout/ContactLayout"
import Info from "./components/Info"
import ContactForm from "./components/ContactForm"
import NotFound from "./components/NotFound"
import JobsLayout from "./layout/JobsLayout"
import Jobs, { HydrateFallback, jobsLoader } from "./pages/Jobs"
import JobDetails, { jobDetailsLoader } from "./components/JobDetails"
import Error from "./components/Error"


function App() {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<ContactLayout />}>
          <Route path="info" element={<Info />} />
          <Route path="contact_form" element={<ContactForm />} />
        </Route>
        <Route path="jobs" element={<JobsLayout />} errorElement={<Error />}>
          {/* 1st fetch the data and then render the component */}
          <Route
            index
            element={<Jobs />}
            loader={jobsLoader}
            hydrateFallbackElement={<HydrateFallback />}
          />
          <Route
            path=":id"
            element={<JobDetails />}
            loader={jobDetailsLoader}
          />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>,
    ),
  );

  return (
    <>
      {/* <div className="flex flex-col min-h-screen">
        <Navbar />

        <div className="flex-1 p-[8%]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        <Footer />
      </div> */}
      <RouterProvider router={router} />
    </>
  )
}

export default App
