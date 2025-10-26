import { FaBed } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-10 py-6 z-50">
      {/* Logo */}
      <div className="text-white font-semibold text-2xl">
        Scenic <span className="font-normal text-sm ml-1">Cottage</span>
      </div>

      {/* Center Curved Menu */}
      <div className="relative flex items-center justify-center">
        {/* SVG curved background */}
        <svg
          className="absolute w-[420px] h-[70px]"
          viewBox="0 0 420 70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="
              M0,35 
              C0,10 20,0 40,0 
              H380 
              C400,0 420,10 420,35 
              C420,60 400,70 380,70 
              H40 
              C20,70 0,60 0,35
              Z"
            fill="white"
            opacity="0.9"
          />
        </svg>

        {/* Nav links */}
        <ul className="relative flex items-center gap-10 px-10 py-4 font-medium text-gray-800">
          <li><a href="#" className="hover:text-green-600 transition">Home</a></li>
          <li><a href="#" className="hover:text-green-600 transition">Rooms</a></li>
          <li><a href="#" className="hover:text-green-600 transition">Services</a></li>
          <li><a href="#" className="hover:text-green-600 transition">About Us</a></li>
        </ul>
      </div>

      {/* Book Now Button */}
      <button className="flex items-center gap-2 border border-white text-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition">
        Book Now <FaBed />
      </button>
    </nav>
  );
};

export default Navbar;
