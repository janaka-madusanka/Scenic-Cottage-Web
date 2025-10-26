import heroImg from "../assets/sigiriya-hero.png";
import Navbar from "../components/Navbar.jsx";
import BookingForm from "../components/BookingForm.jsx";

export default function HeroSection() {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image */}
      <img
        src={heroImg}
        alt="Sigiriya view"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10 flex justify-between items-center h-full px-16 text-white">
        {/* Left Section */}
        <div className="flex flex-col justify-center items-start space-y-8">
          <h1
            className="font-sfpro font-medium text-[112px] leading-[93%] tracking-[0.1px]
                       bg-gradient-to-r from-[#FFFFFF] to-[#CCCCCC]
                       text-transparent bg-clip-text p-10
                       drop-shadow-[0_4px_5px_rgba(0,0,0,0.3)]"
          >
            Your Perfect Getaway <br /> Awaits in Sigiriya
          </h1>

          <div className="w-full max-w-3xl ml-6">
            {/* Booking Form */}
          <BookingForm />
          </div>
        </div>

{/* ===== Right Section  ===== */}
        <div
          className="absolute top-[675px] left-[1260px] w-[587px] pl-6 border-l-4 border-green-500
                     flex flex-col justify-center items-start gap-4"
        >
          {/* Primary paragraph (bold, larger) */}
          <p
            className="font-sfpro font-bold text-[36px] leading-[130%] tracking-[0.1px]
                       text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]
                       md:text-[30px] sm:text-[22px]"
          >
            Experience the best cabana lodging near Sigiriya, crafted for your
            perfect escape.
          </p>

          {/* Secondary paragraph (medium, smaller) */}
          <p
            className="font-sfpro font-medium text-[18px] leading-[100%] tracking-[0.1px]
                       text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]
                       md:text-[16px] sm:text-[14px]"
          >
            No need to worry, your satisfaction is our top priority.
          </p>
        </div>
      </div>
    </div>
  );
}
