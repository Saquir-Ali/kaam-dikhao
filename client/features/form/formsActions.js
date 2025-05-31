import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "https://nextlyaerin-backend.onrender.com/api/templates";

export const submitForm = createAsyncThunk(
  "form/submit",
  async ({ templateId, formData }, { rejectWithValue }) => {
    try {
      const dataToSubmit = new FormData();

      for (const key in formData) {
        const value = formData[key];

        if (key === "projects" && Array.isArray(value)) {
          // Clean projects data: remove imageFile/imagePreview/newTag from JSON,
          // but append image files separately to FormData
          const cleanedProjects = value.map((project, index) => {
            const projectCopy = { ...project };

            if (project.imageFile instanceof File) {
              dataToSubmit.append(`projects[${index}][image]`, project.imageFile);
            }

            delete projectCopy.imageFile;
            delete projectCopy.imagePreview;
            delete projectCopy.newTag;

            return projectCopy;
          });

          dataToSubmit.append("projects", JSON.stringify(cleanedProjects));
        } else if (value instanceof File || value instanceof Blob) {
          dataToSubmit.append(key, value);
        } else if (Array.isArray(value) || (typeof value === "object" && value !== null)) {
          dataToSubmit.append(key, JSON.stringify(value));
        } else {
          dataToSubmit.append(key, value);
        }
      }
      const response = await axios.post(
        `${API_BASE}/${templateId}/submit`,
        dataToSubmit,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0] ||
        "Form submission failed";
      return rejectWithValue({ message: errorMsg });
    }
  }
);
