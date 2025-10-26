import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import RoomCard from "../components/RoomCard.jsx";

import Room1 from "../assets/Rooms/Room1.png";
import Room2 from "../assets/Rooms/Room2.png";
import Room3 from "../assets/Rooms/Room3.png";
import Room4 from "../assets/Rooms/Room4.png";
import Room5 from "../assets/Rooms/Room5.png";

const rooms = [
  {
    name: "Romantic Sunset Room",
    image: Room1,
    bed: "1 Queen Bed",
    guests: "2 Adults",
    price: 95,
  },
  {
    name: "Family Garden Room",
    image: Room2,
    bed: "1 King Bed + 2 Single Beds",
    guests: "4 Adults",
    price: 120,
  },
  {
    name: "Deluxe Jungle Room",
    image: Room3,
    bed: "1 King Bed",
    guests: "2 Adults",
    price: 80,
  },
  {
    name: "Lake View Premium Room",
    image: Room4,
    bed: "1 King Bed + Sofa Bed",
    guests: "3 Adults",
    price: 110,
  },
  {
    name: "Eco Twin Room",
    image: Room5,
    bed: "2 Single Beds",
    guests: "2 Adults",
    price: 70,
  },
];

const RoomCarousel = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent(current === 0 ? rooms.length - 1 : current - 1);
  const nextSlide = () =>
    setCurrent(current === rooms.length - 1 ? 0 : current + 1);

  return (
    <div className="bg-[#f9f7f4] pt-16 pb-0 rounded-t-[50px] relative overflow-hidden">
      {/* Pagination Dots */}
      <div className="flex justify-center space-x-2 mb-6">
        {rooms.map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 rounded-full transition-colors ${
              idx === current ? "bg-green-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Title */}
      <h2 className="text-center text-3xl font-bold mb-10">
        Experience Nature’s Comfort in Every Room
      </h2>

      {/* Carousel Container */}
      <div className="relative flex items-center justify-center px-8 md:px-16">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-2 md:left-4 z-10 bg-white shadow-md rounded-full p-3 hover:bg-gray-100 transition"
        >
          <FaChevronLeft />
        </button>

        {/* Room Cards */}
        <div className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar">
          {rooms.map((room, index) => (
            <div
              key={index}
              className="snap-center transition-transform duration-300"
            >
              <RoomCard room={room} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-2 md:right-4 z-10 bg-white shadow-md rounded-full p-3 hover:bg-gray-100 transition"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Bottom Green Info Section */}
      <div className="bg-[#003B14] text-white mt-16 py-16 px-8 md:px-20 text-center grid md:grid-cols-3 gap-10 h-[400px] justify-center items-center">
        <div>
          <h3 className="font-bold text-[30px]  mb-2">Experience It All</h3>
          <p className="font-semibold text-[20px] text-gray-300 leading-relaxed mt-7">
            From peaceful cabanas to scenic nature views, discover the beauty of
            Sigiriya right from your stay.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-[30px] mb-2">
            Everything You Need in One Place
          </h3>
          <p className="font-semibold text-[20px] text-gray-300 leading-relaxed mt-7">
            Relax, dine, and explore — all with the comfort and care of our
            friendly team.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-[30px] mb-2">Enjoy Exclusive Offers</h3>
          <p className="font-semibold text-[20px] text-gray-300 leading-relaxed mt-7">
            Book directly with us and enjoy special rates, local experiences,
            and warm Sri Lankan hospitality.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoomCarousel;
