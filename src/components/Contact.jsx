import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="flex flex-col items-center mt-10">
      <h1 className="font-bold text-4xl mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 text-transparent bg-clip-text drop-shadow-lg">
        Contact
      </h1>
      <div className="w-full max-w-lg bg-base-200 rounded-xl shadow-lg p-8">
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="input input-bordered w-full"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="input input-bordered w-full"
          />
          <textarea
            placeholder="Your Message"
            className="textarea textarea-bordered w-full"
            rows={4}
          />
          <button
            type="submit"
            className="btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition"
          >
            Send Message
          </button>
        </form>
        <div className="mt-6 text-center text-gray-600">
          Or email us at <span className="text-purple-700 font-semibold">Clothestore@gmail.com</span>
        </div>
      </div>
    </div>
  )
}

export default Contact