import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiClient } from "../api/client";

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async ({ section, q, genre } = {}, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();
      if (section) params.set("section", section);
      if (q) params.set("q", q);
      if (genre) params.set("genre", genre);
      const query = params.toString();
      const data = await apiClient.get(`/books${query ? `?${query}` : ""}`);
      return data.books;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchGenres = createAsyncThunk(
  "books/fetchGenres",
  async (_, { rejectWithValue }) => {
    try {
      const data = await apiClient.get("/books/genres");
      return data.genres;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const booksSlice = createSlice({
  name: "books",
  initialState: {
    items: [],
    genres: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.genres = action.payload;
      });
  },
});

export default booksSlice.reducer;