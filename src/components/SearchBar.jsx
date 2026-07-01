import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ photos, isLoading, error, fetchRandomPhotos, searchPhotos }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const categories = [
    "Nature",
    "Wedding",
    "Travel",
    "Cars",
    "Food",
    "Animals",
    "Architecture",
    "Technology",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    setActiveCategory("");
    searchPhotos(query);
  };

  return (
    <div className="px-[16px] md:px-[60px] lg:px-[100px] py-8">
      {/* Search Bar */}
      <div className="flex items-center justify-center gap-4 flex-wrap">
        <form onSubmit={handleSubmit} className="flex flex-1 max-w-2xl">
          <input
            type="text"
            placeholder="Search for photos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-l-xl border border-gray-300 px-5 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="bg-gray-400 text-white px-6 rounded-r-xl hover:bg-blue-700 transition"
          >
            <FaSearch />
          </button>
        </form>

        <button
          type="button"
          onClick={() => fetchRandomPhotos()}
          className="bg-gray-400 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition whitespace-nowrap"
        >
          Randomize 🎲
        </button>
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setQuery(category);
              setActiveCategory(category);
              searchPhotos(category);
            }}
            className={`px-4 py-2 rounded-full border transition ${
              activeCategory === category
                ? "bg-blue-600 border-blue-600 text-white"
                : "bg-white border-gray-200 text-gray-500 hover:bg-blue-600 hover:border-blue-600 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
