import mail from "../assets/mail-icon.png";
import phone from "../assets/phone-icon.png";
import location from  "../assets/location-icon.png";
const Contact = () => {
  return (
    <div className="my-20 px-10 text-gray-700 lg:px-20">
      <h1 className=" text-blue-800 capitalize text-center">Contact us</h1>
      <p className="text-3xl font-bold mb-10 text-center">Get in Touch</p>

      <div className="flex flex-col md:flex-row items-start justify-between gap-10">
        <div className="flex flex-col  items-start">
          <h1 className="text-2xl mb-3">Send us a message </h1>
          <p className="text-sm mb-5 text-justify">
            Feel free to reach out through contact form or find our contact information below. Your
            feedback, questions, and suggestions are important to us as we strive to provide
            exceptional service to our university community.
          </p>
           <div className="flex justify-center items-center "> <img src={mail} alt="" className="size-5 mr-5 mb-2"/> high.pie.pepper@gmail.com</div>
          <div className="flex justify-center items-center "> <img src={phone} alt="" className="size-5 mr-5 mb-2"/> +977 9818300751</div>
          <div className="flex justify-center items-center "> <img src={location} alt="" className="size-5 mr-5" /> Tokha-3, Kathmandu</div>
        </div>
        
        <div className="mt-10 lg:ml-5 w-full ">
          <form action="#" className="flex flex-col gap-5">
            <div className="flex flex-col w-full">
              <label htmlFor="name">Your name</label>
              <input type="text" id="name" placeholder="Enter you name" className="bg-blue-200/50 px-4 py-2 md:max-w-[500px] " />
            </div>
            <div className="flex flex-col w-full ">
              <label htmlFor="phonenumber">Phone Number</label>
              <input type="text" id="phonenumber" placeholder="Enter your phone number" className="bg-blue-200/50 px-4 py-2 md:max-w-[500px]" />
            </div>
            <div className="flex flex-col w-full ">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Enter your email" className="bg-blue-200/50 px-4 py-2 md:max-w-[500px]" />
            </div>
            
            <div className=" flex flex-col w-full">
              <label htmlFor="message">Write your message here</label>
              <textarea name="message" id="message" className="bg-blue-200/50 px-4 py-2"></textarea>
            </div>

            <button className="bg-blue-800 text-white px-4 py-2 rounded-xl hover:bg-blue-900 transition-all duration-200">Submit now</button>
          </form>
        </div>
        </div>
    </div>
  );
};

export default Contact;
