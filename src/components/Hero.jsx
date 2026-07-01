import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";


export default function Hero({ fetchRandomPhotos, photos }) {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <img
        src={
          photos.length
            ? photos[0].urls.regular
            : "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
        }
        alt={photos.alt_description || "Unsplash photo"}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white mt-24">
        <h1 className="max-w-4xl text-5xl md:text-7xl font-bold leading-tight">
          Your Next Favorite Photo Is Just 
          <span className="text-blue-400 ml-4">One Click</span>  Away
        </h1>

        <p className="mt-6 max-w-2xl text-gray-200 text-lg">
          Discover a fresh collection of stunning images from talented photographers around the world. Randomize your feed, search by category, and save the moments that inspire you.
        </p>
        {/* <Link to="/photoGrid" */}
        <Link to="/photos"
          onClick={() => fetchRandomPhotos()}
          className="px-6 py-2 bg-[#226CE0] text-white text-lg rounded-lg hover:bg-blue-800 transition cursor-pointer mt-6"
        >
          Randomize 🎲
        </Link>
      </div>
    </section>
  );
}
