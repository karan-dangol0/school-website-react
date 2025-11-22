const Footer = () => {
  return (
    <div className="mt-10 border-t-2 border-gray-300 md:px-20   mx-5 md:mx-15 flex  justify-between text-sm gap-10 mb-5 flex-col md:flex-row" >
      <p>©️ Karan Dangol. All rights reserved</p>
      <div className="flex  gap-4 cursor-pointer ">
        <p className="cursor-pointer ">Terms of services.</p>
    <p className="cursor-pointer">Privacy Policy.</p>
    </div>
    </div>
  );
};

export default Footer;