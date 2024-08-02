

export default function Hero() {
  return (
    <div className="relative bg-black text-white flex items-center justify-center overflow-hidden -mt-32 md:-mt-0 -z-50">
      <img 
        src="/personal/my pic.png" 
        alt="Ali Khan" 
        className="absolute inset-0 w-full h-full object-contain z-0 shadow-lg shadow-red-600"
      />
      <div className="relative z-10 flex flex-col md:flex-row justify-center items-center space-x-0 md:space-x-8 mt-28 text-[170px] md:text-[290px]">
        <div className=" font-bold text-white ">DE</div>
        <div className=" font-bold text-white custom-stroke">SI</div>
        <div className=" font-bold text-white ">GN</div>
      </div>
    </div>
  );
}
