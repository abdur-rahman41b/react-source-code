
function Footer() {
  return (
    <div className="text-black/80 bg-red-300 px-5 py-5">
      <footer className="max-w-[60rem] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 sm:gap-8 gap-10 text-xl pb-8">

        <h1 className="text-3xl"><span className="font-extrabold text-[tomato]">B</span>rand</h1>

        <div className="flex flex-col gap-1">
          <h1 className="font-bold mb-3">Company</h1>
          <a href="/">Use cases</a>
          <a href="/">Integrations</a>
          <a href="/">Portfolio</a>
          <a href="/">Integrations</a>
          <a href="/">Portfolio</a>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="font-bold mb-3">Company</h1>
          <a href="/">Use cases</a>
          <a href="/">Integrations</a>
          <a href="/">Portfolio</a>
          <a href="/">Integrations</a>
          <a href="/">Portfolio</a>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="font-bold mb-3">Company</h1>
          <a href="/">Use cases</a>
          <a href="/">Integrations</a>
          <a href="/">Portfolio</a>
          <a href="/">Integrations</a>
          <a href="/">Portfolio</a>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="font-bold mb-3">Contacts</h1>
          <h2 className="text-lg font-medium">Email:</h2>
          <h3 className="text-sm">6yDd3@example.com</h3>
          <h2 className="text-lg font-medium">Phone:</h2>
          <h3 className="text-sm">+1 234 567 89</h3>
          <h3 className="text-sm">+1 234 567 89</h3>
        </div>
      </footer>

      <div className="h-[1px] w-full bg-neutral-600 mb-8"></div>

      <div className="max-w-[60rem] mx-auto flex justify-between items-center pb-8">
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nam, possimus.</p>

        <div className="flex gap-5 font-bold text-blue-800">
          <a href="/">Facebook</a>
          <a href="/">Twitter</a>
          <a href="/">Instagram</a>
        </div>
      </div>
      
      <p className="text-center text-sm">© 2026 Brand. All rights reserved by <span className="font-bold italic font-mono">Abdur Rahman Zisan</span>.</p>
    </div>
  )
}

export default Footer
