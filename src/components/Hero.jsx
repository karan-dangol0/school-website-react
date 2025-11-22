import Navbar from "./Navbar";
import heroImg from "../assets/hero.png";
import { ArrowRight } from "lucide-react";
const Hero = () => {
  return (
    <div id="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.5), rgba(0, 0, 0, .4)), url(${heroImg})`,
      }}
    >
      <Navbar />

      <div className=" min-h-screen w-full flex justify-center items-center text-white flex-col px-4">
        <h1 className="text-2xl md:text-5xl font-semibold text-center">
          We ensure better education <br className="hidden md:block"/> for a better world
        </h1>
        <p className="text-gray-200 text-xs md:text-sm lg:text-base mt-3 text-center">
          Our cutting-edge curriculum is designed to empower students with the knowledge, skills, <br className="hidden md:block" />
          and experiences needed to excel in the dynamic field of education
        </p>
        <button className="bg-white px-4 py-2 rounded-2xl text-black font-bold mt-5 flex justify-center ">
          Explore more{" "}
          <span className="ml-3">
            {" "}
            <ArrowRight />{" "}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Hero;