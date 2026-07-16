
function Pic({ img }) {
  return (
    <>
      <div className="absolute size-30 rounded-full p-1 top-6 left-[31%] bg-white border-3 border-blue-500">
        <img
          className="w-full h-full rounded-full aspect-square object-cover"
          src={img}
          alt="Profile picture"
        />
      </div>
    </>
  );
}

export default Pic
