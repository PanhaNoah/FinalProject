import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const About = ({ cart, setCart }) => {
  return (
    <div className="flex flex-col items-center mt-10 bg-white bg-opacity-70 p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
      <h1 className="font-bold text-4xl mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text drop-shadow-lg">
        About Clothes Store
      </h1>
      <div className="w-full max-w-2xl bg-base-200 rounded-xl shadow-lg p-8 text-lg text-center">
        <p className="mb-6 text-gray-500">
          <span className="font-bold text-purple-600">Clothes Store</span> is your destination for trendy, comfortable, and affordable fashion. 
          We curate the latest styles from around the world, making it easy for you to express yourself and stay ahead of the trends.
        </p>
        <p className="mb-6 text-gray-500">
          Our mission is to provide a seamless shopping experience with a vibrant, user-friendly interface powered by <span className="text-pink-500 font-semibold">React</span>, <span className="text-yellow-500 font-semibold">Tailwind CSS</span>, and <span className="text-purple-500 font-semibold">DaisyUI</span>.
        </p>
        <div className="mb-6 text-gray-500">
          <span className="font-bold text-pink-600">Why shop with us?</span>
          <ul className="list-disc list-inside mt-2 text-left mx-auto max-w-md">
            <li>Wide selection of clothes for all occasions</li>
            <li>Fast and reliable shipping</li>
            <li>Secure checkout and easy returns</li>
            <li>Friendly customer support</li>
            <li>Regular updates with new arrivals</li>
          </ul>
        </div>
        <div className="flex justify-center gap-4 mt-6">
          <span className="badge badge-primary">React</span>
          <span className="badge badge-secondary">Tailwind</span>
          <span className="badge badge-accent">DaisyUI</span>
        </div>
      </div>
    </div>
  )
}

export default About