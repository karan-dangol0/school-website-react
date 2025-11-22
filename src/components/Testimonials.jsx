import { ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
const Testimonials = () => {
 
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonals = [
    {
      name: "karan Dangol",
      location: "Tokha, Kathmandu",
      testimony:
        "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.",
      imgUrl: "../assets/user-1.png",
    },
    {
      name: "person 1",
      location: "Tokha, Kathmandu",
      testimony:
        "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.",
      imgUrl: "../assets/user-2.png",
    },
    {
      name: "karan 2",
      location: "Tokha, Kathmandu",
      testimony:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet temporibus sed, officiis, explicabo veniam voluptatem possimus adipisci odit ipsum magnam esse atque magni. Quas vero nam est autem temporibus eos!.",
      imgUrl: "../assets/user-3.png",
    },
    {
      name: "karan 3",
      location: "Tokha, Kathmandu",
      testimony:
        "Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.",
      imgUrl: "../assets/user-4.png",
    },
  ];

  // console.log(testimonals[0]);
  console.log(currentIndex);
  
  const first = testimonals[currentIndex];
  const second = testimonals[(currentIndex + 1) % testimonals.length];
  

  return (
    <div className="mt-20 flex flex-col gap-4 items-center">
      <h1 className="capitalize text-base font-bold text-blue-800">Testimonials</h1>
      <p className="text-3xl font-bold ">What Student Says</p>
      <div className="flex flex-row-reverse gap-2 md:gap-5 lg:gap-10">
        <button className="" onClick={() => setCurrentIndex((prev) =>( prev + 1 )% testimonals.length)}>
          <ArrowRight className="bg-blue-800 rounded-full text-white" />
        </button>
        <div className=" flex gap-5">
            <div className="bg-gray-100 px-3 md:px-10 py-10 max-w-[350px]">
              <div className="flex flex-col ">
                <div className="">
                  <img src={`${first.imgUrl}`} alt="" srcset="" />
                </div>
                <div className="">
                  <h1 className="text-blue-800 font-semibold text-sm">{first.name}</h1>
                  <p className="mb-5 text-sm">{first.location}</p>
                </div>
              </div>

              <div className="text-xs md:text-base ">{first.testimony}</div>
            </div>
            <div className="bg-gray-100 px-3 md:px-10 py-10 max-w-[350px]">
              <div className="flex flex-col ">
                <div className="">
                  <img src={`${second.imgUrl}`} alt="" srcset="" />
                </div>
                <div className="">
                  <h1 className="text-blue-800 font-semibold text-sm">{second.name}</h1>
                  <p className="mb-5 text-sm">{second.location}</p>
                </div>
              </div>

              <div className="text-xs md:text-base ">{second.testimony}</div>
            </div>
        </div>
        <button className="" onClick={() => setCurrentIndex((prev) =>( prev  - 1 + testimonals.length) % testimonals.length)}>
          <ArrowLeft className="bg-blue-800 text-white rounded-full " />
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
