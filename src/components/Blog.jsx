import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "Latest Trends in Fashion",
    date: "Oct 2, 2025",
    summary: "Discover the hottest styles and colors for this season. Stay ahead with our curated fashion tips!",
    tag: "Trends"
  },
  {
    id: 2,
    title: "How to Style Your Outfits",
    date: "Sep 28, 2025",
    summary: "Learn how to mix and match your wardrobe for any occasion. Simple tricks for a standout look.",
    tag: "Tips"
  },
  {
    id: 3,
    title: "Sustainable Clothing Brands",
    date: "Sep 20, 2025",
    summary: "Support eco-friendly fashion with these top sustainable brands making a difference.",
    tag: "Eco"
  }
];

const Blog = () => {
  return (
    <div className="flex flex-col items-center mt-10">
      <h1 className="font-bold text-4xl mb-4 bg-gradient-to-r from-pink-400 via-yellow-400 to-purple-500 text-transparent bg-clip-text drop-shadow-lg">
        Blog
      </h1>
      <div className="w-full max-w-2xl space-y-6">
        {blogPosts.map(post => (
          <div key={post.id} className="bg-base-200 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="badge badge-accent">{post.tag}</span>
              <span className="text-xs text-gray-500">{post.date}</span>
            </div>
            <h2 className="text-2xl font-bold text-purple-700 mb-2">{post.title}</h2>
            <p className="text-gray-700">{post.summary}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Blog