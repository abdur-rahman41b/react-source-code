import Button from "./Button"

function Header() {
  return (
    <div className="text-black/80 bg-red-300 px-5 py-5">
        <header className="max-w-[60rem] mx-auto flex justify-between items-center text-xl">
          <h1 className="text-3xl"><span className="font-extrabold text-[tomato]">B</span>rand</h1>
          <div className="md:flex gap-7 hidden">
            <a href="/">Features</a>
            <a href="/">Use cases</a>
            <a href="/">Integrations</a>
            <a href="/">Portfolio</a>
          </div>
          <Button title="Join Us" />
        </header>
      </div>
  )
}

export default Header
