import gallery1 from "../assets/gallery-1.png";
import gallery2 from "../assets/gallery-2.png";
import gallery3 from "../assets/gallery-3.png";
import gallery4 from "../assets/gallery-4.png";
import { ArrowRight } from "lucide-react";
const Gallery = () => {
  return (
    <div className=" px-10 md:px-20 mt-20">
      <h3 className="text-base color-blue-800 capitalize text-center font-bold text-blue-800">
        Gallery
      </h3>
      <p className="text-3xl font-bold text-center mb-20">Campus Photos</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <img src={gallery1} alt="" className="rounded-2xl  object-cover" />
        <img src={gallery2} alt="" className="rounded-2xl  object-cover" />
        <img src={gallery3} alt="" className="rounded-2xl  object-cover" />
        <img src={gallery4} alt="" className="rounded-2xl object-cover" />
      </div>
    <button className="px-4 py-3 bg-blue-800 hover:bg-blue-900 text-white rounded-2xl flex justify-center items-center mt-4 mx-auto">See more here <ArrowRight /></button>
    </div>
  );
};

export default Gallery;
