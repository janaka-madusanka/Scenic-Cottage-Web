import React from "react";

export default function PlaceMapCard({ place }) {
  return (
    <div className="relative w-full lg:w-2/3">
      <img
        src={place.mapUrl}
        alt={place.name}
        className="rounded-2xl shadow-lg w-full object-cover"
      />

      <div className="absolute bottom-10 right-10 bg-white rounded-xl shadow-lg p-3 w-52">
        <img
          src={place.image}
          alt={place.name}
          className="rounded-lg mb-2 w-full h-24 object-cover"
        />
        <p className="text-sm font-semibold text-gray-800 text-center">
          {place.name}
        </p>
      </div>
    </div>
  );
}
