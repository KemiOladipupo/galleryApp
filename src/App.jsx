import { BrowserRouter, Router, Route, Routes, Link } from "react-router-dom";
import { useUnsplash } from "./hooks/useUnsplash";
import PhotoGrid from "./components/photoGrid";
import { useLocalStorage } from "./hooks/useLocalStorage";
import MyGallery from "./components/myGallery";
import Hero from "./components/Hero";
import SearchBar from "./components/searchBar";
import Toast from "./components/Toast";

function App() {
  const [gallery, setGallery] = useLocalStorage("gallery", []);
  const { fetchRandomPhotos, searchPhotos, photos, isLoading, error } =
    useUnsplash();

  const addToGallery = (photo) => {
    if (!gallery.some((save) => save.id === photo.id)) {
      setGallery([...gallery, photo]);
    }
  };

  const removeFromGallery = (id) => {
    setGallery(gallery.filter((photo) => photo.id !== id));
  };

  const isInGallery = (id) => gallery.some((saved) => saved.id === id);

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <nav className="bg-[#226CE0] shadow-md py-4 flex justify-between items-center sticky top-0 z-10 px-[16px] md:px-[60px] lg:px-[100px]">
          <Link to={"/"} className="text-sm md:text-2xl font-bold text-white">
            📸 Unsplash Gallery
          </Link>
          <div className="space-x-6 flex justify-between">
            <Link
              to="/gallery"
              className="text-white rounded-md font-medium hover:text-gray-200 transition"
            >
              Gallery ({gallery.length})
            </Link>
          </div>
        </nav>
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <Hero fetchRandomPhotos={fetchRandomPhotos} photos={photos} />
              }
            />
            <Route
              path="/gallery"
              element={
                <MyGallery
                  gallery={gallery}
                  removeFromGallery={removeFromGallery}
                />
              }
            />
            <Route
              path="/photos"
              element={
                <>
                <Toast />
                  <SearchBar searchPhotos={searchPhotos} fetchRandomPhotos={fetchRandomPhotos} />

                  <PhotoGrid
                    photos={photos}
                    isLoading={isLoading}
                    error={error}
                    addToGallery={addToGallery}
                    removeFromGallery={removeFromGallery}
                    isInGallery={isInGallery}
                  />
                </>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
