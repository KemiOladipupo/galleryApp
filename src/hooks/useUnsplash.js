import { useState, useEffect } from "react";

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const BASE_URL = "https://api.unsplash.com";
console.log(ACCESS_KEY);

export const useUnsplash = () => {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRandomPhotos = async (count = 12) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${BASE_URL}/photos/random?count=${count}`, {
        headers: { Authorization: `Client-ID ${ACCESS_KEY}` },
      });

      if (!response.ok) throw new Error(`API Error ${response.status}`);
      const data = await response.json();
      setPhotos(data);
    } catch (error) {
      setError(error.message);
      console.log("Error fetching photos");
    } finally {
      setIsLoading(false);
    }
  };

  const searchPhotos = async (query, perPage = 12) => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${BASE_URL}/search/photos?query=${query}&per_page=${perPage}`,
        {
          headers: {
            Authorization: `Client-ID ${ACCESS_KEY}`,
          },
        },
      );

      if (!response.ok) throw new Error(`API Error ${response.status}`);

      const data = await response.json();

      setPhotos(data.results);
    } catch (error) {
      console.error(error)
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomPhotos();
  }, []);

  return { photos, isLoading, error, fetchRandomPhotos, searchPhotos };
};
