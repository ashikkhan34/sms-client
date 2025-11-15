import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProviders = createAsyncThunk(
  "provider/fetchProviders",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("http://localhost:4000/api/provider/");
      const data = res.data;
      console.log(data)
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

const providerSlice = createSlice({
  name: "provider",
  initialState: {
    providers: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProviders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProviders.fulfilled, (state, action) => {
        state.loading = false;
        state.providers = action.payload;
      })
      .addCase(fetchProviders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default providerSlice.reducer;
