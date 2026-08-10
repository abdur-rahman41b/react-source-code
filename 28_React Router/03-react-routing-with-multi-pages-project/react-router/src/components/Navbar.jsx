import { NavLink, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate();

  // function to apply active class to the active Nav link to change its color to red
  const navLinkStyles = ({ isActive }) => isActive ? "text-red-500" : "text-neutral-600";

  return (
    <div className='w-full flex items-center justify-between px-[8%] py-[15px]'>
      <h1 className='text-3xl font-bold font-serif'>Logo</h1>
      <ul className='flex gap-10 py-[10px] px-[30px] rounded-full shadow-md shadow-neutral-400 font-medium text-lg'>
        <NavLink to='/' className={navLinkStyles}>Home</NavLink>
        <NavLink to='/products' className={navLinkStyles}>Products</NavLink>
        <NavLink to='/about' className={navLinkStyles}>About</NavLink>
        <NavLink to='/contact' className={navLinkStyles}>Contact</NavLink>
      </ul>
      <button className='btn btn-primary rounded-full shadow-md shadow-neutral-400 active:shadow-xs transition-all duration-300 ease-in-out' onClick={() =>  navigate('/jobs', {replace: true})}>Jobs</button> {/* navigate to about page on click of the button and replace the current page in the history stack */ }
    </div>
  )
}

export default Navbar
