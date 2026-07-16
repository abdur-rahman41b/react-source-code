import Button from "./Button"

function Hero() {
  return (
    <div className="max-w-[60rem] mx-auto text-center pt-[3rem] sm:pt-[5rem] md:pt-[8rem] mb-10 sm:mb-[12rem]">
      <h1 className="text-neutral-900 text-3xl sm:text-7xl font-bold font-serif capitalize">The best way to <span className=" bg-amber-400 rounded-xl px-3">review</span> creative assets</h1>
      <p className="text-lg text-neutral-600 my-7">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ex veritatis excepturi debitis, totam placeat ullam quae accusamus. Maxime, veniam exercitationem?</p>

      <div className="text-3xl">
        <Button title="Get Started" />
      </div>
    </div>
  )
}

export default Hero
