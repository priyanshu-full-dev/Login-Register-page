import React from 'react';

const Secard = ({ setToggle }) => {
  return (
    <div className="w-[400px] h-[500px] rounded-3xl text-black flex items-center flex-col gap-6 p-8 bg-[url(./image/2986.jpg)] bg-cover shadow-2xl">
      <h1 className="text-2xl font-medium mt-4">REGISTER NOW</h1>
      <div className="flex flex-col gap-5 w-full">
        <input
          className="border-2 px-6 text-2xl py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          type="text"
          placeholder="Enter Your Name"
        />
        <input
          className="border-2 px-6 text-2xl py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          type="email"
          placeholder="Enter Your Email"
        />
        <input
          className="border-2 px-6 text-2xl py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          type="password"
          placeholder="Enter Your Password"
        />
        <button
          type="button"
          className="bg-[#0E2C48] hover:bg-[#0a1f33] text-white px-6 text-lg py-3 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg"
        >
          Register
        </button>
      </div>
      <div className="flex flex-col items-center gap-2 font-['roboto']">
        <h2> I have an account</h2>
        <h2
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-700 cursor-pointer font-['roboto'] font-semibold hover:text-blue-600 transition-colors"
        >
          Login
        </h2>
      </div>
    </div>
  );
};

export default Secard;