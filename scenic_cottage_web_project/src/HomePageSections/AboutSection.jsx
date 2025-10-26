import React from "react";

// Import images
import minneriyaImg from "../assets/About/minneriya.jpg";
import pidurangalaImg from "../assets/About/pidurangala.jpg";
import dambullaImg from "../assets/About/dambulla.jpg";
import polonnaruwaImg from "../assets/About/polonnaruwa.jpg";
import kaudullaImg from "../assets/About/kaudulla.jpg";
import ritigalaImg from "../assets/About/ritigala.jpg";
import SigiriyaImg from "../assets/About/Sigiriya.jpeg";
import LionImg from "../assets/About/Lion.jpg";

// Reusable Image Card component with styling and fallback
const ImageCard = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    className={`w-full h-full object-cover rounded-xl shadow-lg transition-transform duration-500 hover:scale-[1.02] ${className}`}
  />
);

const AboutSection = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 md:px-16 font-inter">
      <div className="max-w-full px-20 mx-auto">
        {/* Header section */}
        <div className="grid grid-cols-1 md:grid-cols-3  items-start mb-12 border-b pb-8 border-gray-200">
          <div className="md:col-span-2 ">
            <h2
              className="text-4xl font-extrabold mb-4 tracking-tight
               bg-gradient-to-r from-[#252525] to-[#e9e4e4]
               bg-clip-text text-transparent"
            >
              About Our Hidden Haven
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              At our Sigiriya cabana hotel, we offer a peaceful escape
              surrounded by nature. Each stay <br />
              is designed with comfort, warmth, and authentic Sri Lankan
              hospitality in mind. Whether <br />
              you’re here to relax or explore, we make every moment feel like
              home.
            </p>
          </div>

          <div className="flex md:justify-end justify-start items-center md:items-start pt-2">
            <h3 className="text-6xl font-bold text-[#007326] tracking-wide p-3 ">
              Since 2020
            </h3>
          </div>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-7 md:grid-rows-3 md:h-[700px]">
          <ImageCard
            src={kaudullaImg}
            alt="Guests on a safari jeep spotting wildlife near the resort."
            className="col-span-2 row-span-2"
          />

          <ImageCard
            src={SigiriyaImg}
            alt="The main cabana building with an upper deck."
            className="col-span-1 row-span-2"
          />

          <ImageCard
            src={LionImg}
            alt="Resort sign nestled in the jungle foliage."
            className="col-span-2 row-span-1"
          />

          <ImageCard
            src={pidurangalaImg}
            alt="Lush, green jungle pathway leading into the cabanas."
            className="col-span-2 row-span-3"
          />

          <ImageCard
            src={dambullaImg}
            alt="A close-up view of a cabana's welcoming porch area."
            className="col-span-2 row-span-1"
          />

          <ImageCard
            src={ritigalaImg}
            alt="A small, standalone cabana nestled in the garden."
            className="col-span-1 row-span-1"
          />

          <ImageCard
            src={polonnaruwaImg}
            alt="The interior of a clean, minimalist cabana bedroom."
            className="col-span-1 row-span-1"
          />

          <ImageCard
            src={minneriyaImg}
            alt="A wide view of two cabanas side-by-side with a paved walkway."
            className="col-span-3 row-span-1"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
