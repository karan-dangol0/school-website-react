import { useState, useEffect } from "react";
import Logo from "../assets/logo.png";
import { Menu, X } from "lucide-react";
import ScrollIntoView from "react-scroll-into-view";
const Navbar = () => {

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
     }
    } 
  
    window.addEventListener("scroll", handleScroll);
    return () => window.addEventListener("scroll", handleScroll);
    
  },  [])
  
  return (
    <div className={`flex justify-between items-center px-8 md:px-8 lg:px-16 py-2  h-16 ${scrolled ? "bg-blue-500": "bg-transparent"} backdrop-blur-xs w-full fixed top-0 right-0 z-100`}>
      <img src={Logo} alt="" className=" w-[100px] md:w-[120px] lg:w-[200px] lg:ml-10" />

      {/* DESKTOP links */}
      <div className="flex-1 hidden md:block">
        <ul className="flex justify-center items-center text-white gap-5 lg:gap-12 md:gap-6  md:text-base lg:text-lg ">
          <li className="">
            <ScrollIntoView selector="#hero">Home</ScrollIntoView>
          </li>
          <li className="">
            {/* <Link to="program" smooth={true} duration={500} offset={-64}>Program</Link> */}
            Program
          </li>
          <li className="">
            {/* <Link to="about" smooth={true} duration={500}>About us</Link> */}
    About us
          </li>
          <li className="">
    Campus
            {/* <Link to="campus" smooth={true} duration={500}>campus</Link> */}
          </li>
          <li className="">
    Testimonals
            {/* <Link to="testimonals" smooth={true} duration={500}>Testimonals</Link> */}
          </li>
          
     
          <li className="bg-white text-black rounded-3xl px-4 py-2">
            {" "}
            <button>Contact us</button>
          </li>
        </ul>
      </div>

      {/* MOBILE LINKS */}

      <div className="md:hidden fixed top-5 right-5 z-100">
        <Menu className=" text-white cursor-pointer" onClick={() => setOpen((prev) => !prev)} />
        <div
          className={` w-[250px] bg-blue-500  h-screen transition-all fixed right-0 top-0 duration-300 transform  ${open ? "translate-x-0" : "translate-x-full"}  `}
        >
          <X
            className=" text-white absolute top-3 right-6"
            onClick={() => setOpen((prev) => !prev)}
          />
          <ul className="flex flex-col gap-16 items-center mt-20 text-white font-bold ">
            <li className="cursor-pointer  ">Home</li>
            <li className="cursor-pointer">Program</li>
            <li className="cursor-pointer">About us</li>
            <li className="cursor-pointer">Campus</li>
            <li className="cursor-pointer">Testimonials</li>
            <li className="bg-white text-black rounded-3xl px-4 py-2 cursor-pointer">
              {" "}
              <button>Contact us</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;



