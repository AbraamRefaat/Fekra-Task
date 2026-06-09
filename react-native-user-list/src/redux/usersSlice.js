import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "https://jsonplaceholder.typicode.com/users";
const CACHE_KEY = "user-list.cache";
const PAGE_SIZE = 4; // users revealed per "Load More" tap

// Transform a raw API user into the shape the UI needs.
// Combines the nested address object into a single readable string.
const transformUser = (u) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  address: `${u.address.street}, ${u.address.city}, ${u.address.zipcode}`,
});

// Fetch users from the API. Falls back to AsyncStorage cache when offline.
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const data = await res.json();
      const users = data.map(transformUser);
      // Cache for offline use.
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(users));
      return { users, fromCache: false };
    } catch (err) {
      // Offline (or API error): try the cache.
      try {
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        if (cached) {
          return { users: JSON.parse(cached), fromCache: true };
        }
      } catch (cacheErr) {
        console.error("Cache read failed:", cacheErr);
      }
      return rejectWithValue(err.message || "Failed to fetch users");
    }
  }
);

const initialState = {
  all: [], // full transformed list
  search: "", // search query (by name)
  visibleCount: PAGE_SIZE, // how many to show (pagination)
  status: "idle", // idle | loading | succeeded | failed
  error: null,
  fromCache: false,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      // Reset pagination whenever the search changes.
      state.visibleCount = PAGE_SIZE;
    },
    loadMore(state) {
      state.visibleCount += PAGE_SIZE;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.all = action.payload.users;
        state.fromCache = action.payload.fromCache;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { setSearch, loadMore } = usersSlice.actions;

// --- Selectors ---
const selectFilteredUsers = (state) => {
  const q = state.users.search.trim().toLowerCase();
  if (!q) return state.users.all;
  return state.users.all.filter((u) => u.name.toLowerCase().includes(q));
};

export const selectVisibleUsers = (state) =>
  selectFilteredUsers(state).slice(0, state.users.visibleCount);

export const selectHasMore = (state) =>
  state.users.visibleCount < selectFilteredUsers(state).length;

export default usersSlice.reducer;
