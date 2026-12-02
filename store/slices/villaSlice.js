import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  savedIds: [],
  location: "",
  checkIn: "",
  checkOut: "",
  guests: 2,
  pets: 0,
  maxPrice: 50000,
  propertyTypes: [],
  bedrooms: [],
  amenities: [],
  nearMumbai: false,
  nearPune: false,
  instantBookOnly: false,
  sortBy: "Guest Favorites",
  showMap: false,
};

const villaSlice = createSlice({
  name: "villas",
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const id = action.payload;
      if (state.savedIds.includes(id)) {
        state.savedIds = state.savedIds.filter((item) => item !== id);
      } else {
        state.savedIds.push(id);
      }
    },
    setSearchQuery: (state, action) => {
      const { location, checkIn, checkOut, guests, pets } = action.payload;
      if (location !== undefined) state.location = location;
      if (checkIn !== undefined) state.checkIn = checkIn;
      if (checkOut !== undefined) state.checkOut = checkOut;
      if (guests !== undefined) state.guests = guests;
      if (pets !== undefined) state.pets = pets;
    },
    setMaxPrice: (state, action) => {
      state.maxPrice = action.payload;
    },
    toggleFilterItem: (state, action) => {
      const { key, value } = action.payload;
      const list = state[key];
      if (!Array.isArray(list)) return;
      if (list.includes(value)) {
        state[key] = list.filter((item) => item !== value);
      } else {
        state[key].push(value);
      }
    },
    toggleBooleanFilter: (state, action) => {
      const key = action.payload;
      state[key] = !state[key];
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    resetAllFilters: (state) => {
      const savedIds = state.savedIds;
      Object.assign(state, { ...initialState, savedIds });
    },
  },
});

export const {
  toggleWishlist,
  setSearchQuery,
  setMaxPrice,
  toggleFilterItem,
  toggleBooleanFilter,
  setSortBy,
  resetAllFilters,
} = villaSlice.actions;

export default villaSlice.reducer;