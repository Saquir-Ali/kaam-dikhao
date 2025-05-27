import { useState, useEffect } from "react";

const usePreviewImage = (image) => {
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (!image) {
      setPreviewUrl(null);
      return;
    }

    // Local File object
    if (image instanceof File) {
      const objectUrl = URL.createObjectURL(image);
      setPreviewUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }

    // Cloudinary or similar object with secure_url
    if (typeof image === "object" && image.secure_url) {
      setPreviewUrl(image.secure_url);
      return;
    }

    // Direct string URL
    if (typeof image === "string") {
      setPreviewUrl(image);
      return;
    }

    setPreviewUrl(null);
  }, [image]);

  return previewUrl;
};

export default usePreviewImage;
