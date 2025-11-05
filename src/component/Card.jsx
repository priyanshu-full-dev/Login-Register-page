import React from 'react';

const Card = ({ setToggle }) => {
  return (
    <div className="w-[400px] h-[500px] rounded-3xl text-white flex items-center flex-col gap-9 p-8 bg-[url(./image/2538.jpg)] bg-cover shadow-2xl">
      <h1 className="text-3xl font-bold mt-4">LOGIN</h1>
      <div className="flex flex-col gap-6 w-full">
        <input
          className="border-2   text-white px-6 text-2xl py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          type="text"
          placeholder="Enter Your Username"
        />
        <input
          className="border-2 border-white  text-white px-6 text-2xl py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          type="password"
          placeholder="Enter Your Password"
        />
        <button
          type="button"
          className="bg-[#0E2C48] hover:bg-[#0a1f33] px-6 text-lg py-3 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-lg"
        >
          Login
        </button>
      </div>
      <div className="flex flex-col items-center gap-2 mt-2">
        <h2 className="font-['roboto']">Don't have an account</h2>
        <h2
          onClick={() => setToggle((prev) => !prev)}
          className="text-blue-700 cursor-pointer font-['roboto'] font-semibold hover:text-blue-600 transition-colors"
        >
          Register here
        </h2>
      </div>
    </div>
  );
};

export default Card;