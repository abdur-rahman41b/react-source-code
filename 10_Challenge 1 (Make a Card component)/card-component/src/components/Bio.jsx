import Media from "./Media";
function Bio({name, role}) {
  return (
    <div className="text-center">
      <h1 className="text-2xl text-center mt-8 font-sans font-bold text-neutral-700">
        {name}
      </h1>
      <p className="font-medium text-neutral-700">
        {role}
      </p>

      <Media />

    </div>
  );
}

export default Bio;
