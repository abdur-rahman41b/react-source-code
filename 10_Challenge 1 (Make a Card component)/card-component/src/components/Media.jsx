import { CiFacebook } from "react-icons/ci";
import { IoLogoInstagram, IoLogoTwitter } from "react-icons/io";
import { FaYoutube } from "react-icons/fa";

function Media() {
  return (
    <div className="grid grid-cols-4 gap-2 px-20 mt-2">
      <span className="size-7 grid items-center justify-items-center rounded-full bg-blue-500 text-white">
        <CiFacebook />
      </span>
      <span className="size-7 grid items-center justify-items-center rounded-full bg-blue-500 text-white">
        <IoLogoTwitter />
      </span>
      <span className="size-7 grid items-center justify-items-center rounded-full bg-blue-500 text-white">
        <IoLogoInstagram />
      </span>
      <span className="size-7 grid items-center justify-items-center rounded-full bg-blue-500 text-white">
        <FaYoutube />
      </span>
    </div>
  );
}

export default Media;
