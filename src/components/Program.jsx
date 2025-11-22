import Program1 from "../assets/program-1.png";
import Program2 from "../assets/program-2.png";
import Program3 from "../assets/program-3.png";
const Program = () => {
  return (
    <div className="my-20 lg:mb-70" id="program">
      <div className="">
        <p className="font-bold text-blue-800 capitalize text-center">Our Program</p>
        <h1 className="text-3xl text-center font-bold">What We Offer</h1>
        <div className="flex flex-col md:flex-row gap-6 mt-20 px-20 justify-center ">
          {/* <img src={Program1} alt="" srcset="" className="md:size-50 lg:size-1/3 rounded-xl"/>
          <img src={Program2} alt="" srcset="" className="md:size-50 rounded-xl lg:size-1/3"/>
          <img src={Program3} alt="" srcset=""  className="rounded-xl md:size-50 lg:size-1/3"/>*/}

          {[Program1, Program2, Program3].map((image, i) => (
            <div className="lg:w-1/3 md:size-50 relative group" key={i}>
              <img src={image} />
              <div className="absolute    bottom-0 left-0 w-full h-full flex justify-center items-center translate-y-full group-hover:translate-y-0 transition-all duration-300">
                <p className="text-white text-2xl md:text-base lg:text-lg  font-semibold hidden group-hover:block">
                  Degress something
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Program;