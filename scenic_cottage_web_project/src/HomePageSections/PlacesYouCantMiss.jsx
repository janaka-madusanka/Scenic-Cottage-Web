import React, { useState } from "react";
import PlaceMapCard from "../components/PlaceMapCard.jsx";

// Import images for each location
import minneriyaImg from "../assets/Places/minneriya.jpg";
import pidurangalaImg from "../assets/Places/pidurangala.jpg";
import dambullaImg from "../assets/Places/dambulla.jpg";
import polonnaruwaImg from "../assets/Places/polonnaruwa.jpg";
import kaudullaImg from "../assets/Places/kaudulla.jpg";
import ritigalaImg from "../assets/Places/ritigala.jpg";

export default function PlacesYouCantMiss() {
  const places = [
    {
      name: "Pidurangala Rock",
      image: pidurangalaImg,
      mapUrl:
        "https://api.mapbox.com/styles/v1/mapbox/light-v10/static/80.75,7.85,9,0,0/800x500?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGlyZTR2bDgwMWszM2xucnUwZHZxM3JqIn0.VYQcpQX5wlrUJeKdoP3EvQ",
    },
    {
      name: "Minneriya National Park",
      image: minneriyaImg,
      mapUrl:
        "https://api.mapbox.com/styles/v1/mapbox/light-v10/static/80.819,8.033,10,0,0/800x500?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGlyZTR2bDgwMWszM2xucnUwZHZxM3JqIn0.VYQcpQX5wlrUJeKdoP3EvQ",
    },
    {
      name: "Dambulla Cave Temple",
      image: dambullaImg,
      mapUrl:
        "https://api.mapbox.com/styles/v1/mapbox/light-v10/static/80.65,7.85,10,0,0/800x500?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGlyZTR2bDgwMWszM2xucnUwZHZxM3JqIn0.VYQcpQX5wlrUJeKdoP3EvQ",
    },
    {
      name: "Polonnaruwa Ancient City",
      image: polonnaruwaImg,
      mapUrl:
        "https://api.mapbox.com/styles/v1/mapbox/light-v10/static/81.003,7.95,10,0,0/800x500?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGlyZTR2bDgwMWszM2xucnUwZHZxM3JqIn0.VYQcpQX5wlrUJeKdoP3EvQ",
    },
    {
      name: "Kaudulla National Park",
      image: kaudullaImg,
      mapUrl:
        "https://api.mapbox.com/styles/v1/mapbox/light-v10/static/80.95,8.1,10,0,0/800x500?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGlyZTR2bDgwMWszM2xucnUwZHZxM3JqIn0.VYQcpQX5wlrUJeKdoP3EvQ",
    },
    {
      name: "Ritigala Forest Monastery",
      image: ritigalaImg,
      mapUrl:
        "https://api.mapbox.com/styles/v1/mapbox/light-v10/static/80.667,8.133,10,0,0/800x500?access_token=pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGlyZTR2bDgwMWszM2xucnUwZHZxM3JqIn0.VYQcpQX5wlrUJeKdoP3EvQ",
    },
  ];

  const [activePlace, setActivePlace] = useState(places[1]); // Default: Minneriya

  return (
    <section className="w-full bg-white py-16">

      {/* Main Section */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 px-6 md:px-20 mt-16">
        {/* Left Side List */}
        <div className="space-y-4 text-left w-full lg:w-1/3">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Places You Can’t Miss
          </h2>

          {places.map((place) => (
            <div
              key={place.name}
              onClick={() => setActivePlace(place)}
              className={`cursor-pointer transition-all font-medium ${
                activePlace.name === place.name
                  ? "text-green-700 border-l-2 border-green-600 pl-2"
                  : "text-gray-700 hover:text-green-600"
              }`}
            >
              {place.name}
            </div>
          ))}

          <p className="text-green-700 font-semibold cursor-pointer mt-4 hover:underline">
            Explore More ...
          </p>
        </div>

        {/* Right Side Dynamic Map */}
        <PlaceMapCard place={activePlace} />
      </div>
    </section>
  );
}
