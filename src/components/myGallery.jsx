import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import CarouselModal from "./modals/carouselModal";
import ConfirmDeleteModal from "./modals/ConfirmDeleteModal";

export default function MyGallery({ gallery, removeFromGallery }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [photoToDelete, setPhotoToDelete] = useState(null);

  const openCarousel = (index) => setSelectedIndex(index);
  const closeCarousel = () => setSelectedIndex(null);

  const openDeleteModal = (id) => {
    setPhotoToDelete(id);
  };

  const closeDeleteModal = () => {
    setPhotoToDelete(null);
  };

  const confirmDelete = () => {
    removeFromGallery(photoToDelete);
    closeDeleteModal();
  };

  const selectedPhoto = gallery.find(
    (photo) => photo.id === photoToDelete
  );

  if (gallery.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-2xl">📭 Your gallery is empty.</p>
        <p className="mt-2">
          Go to the home page and ❤️ some photos to save them here.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-[16px] md:px-[60px] lg:px-[100px] py-10">
        {gallery.map((photo, index) => (
          <div
            key={photo.id}
            className="bg-white rounded-xl shadow-md overflow-hidden transition hover:scale-[1.02]"
          >
            <img
              src={photo.urls.small}
              alt={photo.alt_description || "Saved photo"}
              className="w-full h-48 object-cover cursor-pointer"
              onClick={() => openCarousel(index)}
            />

            <div className="p-3 flex justify-between items-center">
              <p className="text-sm text-gray-700 truncate">
                by {photo.user.name}
              </p>

              <button
                onClick={() => openDeleteModal(photo.id)}
                className="text-red-500 hover:text-red-700 transition"
                aria-label="Remove photo"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Image Carousel */}
      {selectedIndex !== null && (
        <CarouselModal
          photos={gallery}
          initialIndex={selectedIndex}
          onClose={closeCarousel}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={photoToDelete !== null}
        photo={selectedPhoto}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />
    </>
  );
}