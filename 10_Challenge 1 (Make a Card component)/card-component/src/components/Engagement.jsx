import { FiHeart } from "react-icons/fi";
import { LiaShareSquareSolid } from "react-icons/lia";
import { FaRegComment } from "react-icons/fa";
function Engagement({ like, comment, share }) {
  return (
    <div className="grid grid-cols-[1fr_1fr_1fr] items-center justify-between gap-12 px-10 -mb-2">
      <span className="grid grid-cols-2 items-center justify-center">
        <FiHeart />
        {like}
      </span>

      <span className="grid grid-cols-2 items-center pl-3">
        <FaRegComment />
        {comment}
      </span>

      <span className="grid grid-cols-2 items-center gap-0.5 pr-4">
        <LiaShareSquareSolid />
        {share}
      </span>
    </div>
  );
}

export default Engagement;
