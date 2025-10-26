import React from "react";
import scenic from "../assets/scenic.png";

const NewsletterSignup = () => {
  return (
    <div className="relative bg-[#021303] text-white h-[500px] w-full overflow-hidden py-20 px-6 lg:px-24">
      
      {/* Left Content */}
      <div className="relative z-10 max-w-lg">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Stay in the Loop
        </h2>

        <p className="text-gray-300 text-base md:text-lg mb-6">
          Sign up to hear from us! Get exclusive offers, updates,
          and insider tips for your perfect Sigiriya getaway.
        </p>

        {/* Email Form */}
        <form className="flex flex-col sm:flex-row gap-3 mb-3">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full sm:w-80 px-4 py-2 bg-[#f1f1f1] text-black placeholder-gray-500 rounded-lg outline-none "
            required
          />
          <button
            type="submit"
            className="bg-[#29c46b] hover:bg-[#21a95d] text-black font-semibold px-6 py-2 rounded-lg transition"
          >
            Subscribe
          </button>
        </form>

        <p className="text-xs text-gray-500">
          You can opt out anytime. See our{" "}
          <a href="/privacy" className="underline text-green-600 hover:text-white">
            privacy statement.
          </a>
        </p>
      </div>

      {/* Right Rotated Big Image */}
      <img
        src={scenic}
        alt="Scenic Cottage Key"
        className="absolute right-[-120px] top-1/2 -translate-y-1/2 rotate-[-20deg] w-[330px] md:w-[480px] opacity-95"
      />

    </div>
  );
};

export default NewsletterSignup;
