import Pic from "./Pic"
import Bio from "./Bio"
import Button from "./Button";
import Engagement from "./Engagement";


function Card({name, role, img, like, comment, share}) {
  return (
    <>
      <div className="h-90 w-77 overflow-hidden rounded-2xl grid grid-cols-1 grid-rows-[1fr_2fr]">
        <div className="bg-blue-500 relative">
          <Pic img={img} />
        </div>

        <div className="grid grid-rows-[1fr_1fr] bg-white">
          <Bio name={name} role={role} />

          <div className="grid ">
            <div className="px-7  grid grid-cols-2 items-center justify-between gap-5 -mb-10">
              <Button title="Subscribe" />
              <Button title="Message" />
            </div>

            <Engagement like={like} comment={comment} share={share} />
          </div>
        </div>
      </div>
    </>
  );
}

export default Card
