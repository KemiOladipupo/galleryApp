import { useEffect, useState } from "react";

function Toast() {
  const [show, setShow] = useState(false);

  useEffect(() => {
  
    const showTimer = setTimeout(() => {
      setShow(true);
    }, 800);

    const hideTimer = setTimeout(() => {
      setShow(false);
    }, 4000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      className={`fixed top-24 right-5 z-50 transition-all duration-500 ${
        show
          ? "opacity-100 translate-x-0"
          : "opacity-0 translate-x-10 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-xl shadow-2xl border border-blue-100 p-5 w-80">
        <div className="flex items-start gap-3">
          <div className="text-3xl">❤️</div>

          <div>
            <h3 className="font-semibold text-gray-800">
              Save Your Favorites
            </h3>

            <p className="text-sm text-gray-600 mt-1">
              Click the heart icon on any photo to save it to your Gallery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Toast