import Button from "./Button";

// DATA { name, age } is coming from parent
function Card({ data, isStudent, content }) {
  const { name, age } = data;

   function click1() {
     console.log("clicked 1");
   }

  return (
    <div className="text-center w-55 h-60 bg-amber-300 px-5 py-8 flex flex-col justify-between">
      <p className="font-mono font-bold text-4xl">{name}</p>
      <p className="text-xl">Age : {age} years old</p>

      {content}
      
      {/* taking function as props */}
      <Button func={click1} />

    </div>
  );
}

export default Card;
