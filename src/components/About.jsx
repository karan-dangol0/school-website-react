import about from "../assets/about.png"
const About = () => {
  return (
    <div className="mt-20 px-16  flex flex-col-reverse lg:flex-row items-center justify-center">
      
        <img src={about} alt=""  className="rounded-xl size-[350px] mr-15 md:size-[500px] object-cover"/>

        <div className="">
        <h1 className="text-2xl capitalize text-blue-800 font-bold mb-2">About University </h1>
        <h1 className="text-4xl font-semibold mb-10">Nurturing <br />Tomorrow's Leaders Today</h1>
          <p className="text-sm md:text-base text-gray-700 text-justify">
            Embark on a transformative educational journey with our university's comprehensive
            education programs. Our cutting-edge curriculum is designed to empower students with the
            knowledge, skills, and experiences needed to excel in the dynamic field of education. </p> <p className="text-justify my-4 text-sm md:text-base text-gray-700">
     
            With a focus on innovation, hands-on learning, and personalized mentorship, our programs
            prepare aspiring educators to make a meaningful impact in classrooms, schools, and
            communities. </p> <p className="mb-4  text-sm md:text-base text-gray-700 text-justify"> Whether you aspire to become a teacher, administrator, counselor, or
            educational leader, our diverse range of programs offers the perfect pathway to achieve
            your goals and unlock your full potential in shaping the future of education.
          </p>
        </div>
    
    </div>
  );
};

export default About;