import React from "react";
import { FaBed, FaUser, FaHeart } from "react-icons/fa";

const RoomCard = ({ room }) => {
  return (
    <div className="w-[300px] bg-white rounded-2xl shadow-md overflow-hidden relative flex-shrink-0">
      {/* Image with heart icon */}
      <div className="relative w-full h-52 md:h-64">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover"
        />
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition">
          <FaHeart className="text-gray-500 hover:text-red-500" />
        </button>
      </div>

      {/* Room Details */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-semibold text-lg md:text-xl">{room.name}</h3>
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <FaBed /> <span>{room.bed}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaUser /> <span>{room.guests}</span>
          </div>
        </div>
        <p className="text-[#D4A017] font-semibold text-lg md:text-xl">
          ${room.price} <span className="text-gray-500 text-sm">per day</span>
        </p>
      </div>
    </div>
  );
};

export default RoomCard;
