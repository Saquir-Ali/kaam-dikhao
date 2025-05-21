import { createSlice} from "@reduxjs/toolkit";
import { fetchAllTemplate, fetchTemplateById, fetchTemplateBySlug } from "../../features/template/templateActions";
const templateSlice = createSlice({
  name: "template",
  initialState: {
    all: [],         // list of all templates
    current: null,   // single template (e.g., for editing/viewing)
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentTemplate: (state) => {
      state.current = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all templates
      .addCase(fetchAllTemplate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllTemplate.fulfilled, (state, action) => {
        state.loading = false;
        state.all = action.payload;
      })
      .addCase(fetchAllTemplate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch template by ID
      .addCase(fetchTemplateById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTemplateById.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchTemplateById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchTemplateBySlug.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTemplateBySlug.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchTemplateBySlug.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || action.payload || "Something went wrong";
        state.current = {
          template: action.payload?.template || null,
          data: null
        };
      });
  },
});

export const { clearCurrentTemplate } = templateSlice.actions;
export default templateSlice.reducer;
