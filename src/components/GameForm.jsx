import React from "react";
import { useState } from "react";
export const GameForm = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass the object up to the parent page
    onSubmit({ title, genre, rating: parseInt(rating) });
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6 rounded-xl bg-gray-800 p-8 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white text-center">
          Add New Game
        </h2>

        <div className="flex flex-col">
          <label className="mb-2 text-sm font-medium text-gray-300">
            Game Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            className="rounded-lg bg-gray-700 border border-gray-600 p-2.5 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-2 text-sm font-medium text-gray-300">
            Genre
          </label>
          <input
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            type="text"
            className="rounded-lg bg-gray-700 border border-gray-600 p-2.5 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-2 text-sm font-medium text-gray-300">
            Rating
          </label>
          <input
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            type="text"
            className="rounded-lg bg-gray-700 border border-gray-600 p-2.5 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 active:scale-95 transition-transform"
        >
          Add to Library
        </button>
      </form>
    </div>
  );
};
