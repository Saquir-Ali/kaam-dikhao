// utils/normalizeProjects.js

export default function normalizeProjects(projects = []) {
  return projects.map((proj) => {
    const normalizedProj = { ...proj };

    // Ensure 'newTag' always exists as a string
    normalizedProj.newTag = typeof proj.newTag === "string" ? proj.newTag : "";

    // Normalize 'image' field
    if (proj.imageFile) {
      // Case: New file uploaded
      normalizedProj.image = proj.imageFile;
    } else if (proj.image && typeof proj.image === "object" && proj.image.secure_url) {
      // Case: Already has a secure_url from a previous upload (like Cloudinary)
      normalizedProj.image = proj.image;
    } else if (proj.imagePreview) {
      // Case: Local preview before uploading
      normalizedProj.image = proj.imagePreview;
    } else {
      // Fallback: no image
      normalizedProj.image = null;
    }

    return normalizedProj;
  });
}
