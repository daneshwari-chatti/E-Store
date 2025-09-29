import { createSlice } from '@reduxjs/toolkit';

// Utility function to sync with localStorage
const updateWishlist = (state) => {
  localStorage.setItem('wishlist', JSON.stringify(state));
  return state;
};

const initialState = localStorage.getItem('wishlist')
  ? JSON.parse(localStorage.getItem('wishlist'))
  : { wishlistItems: [] };

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const item = action.payload;
      const existItem = state.wishlistItems.find((x) => x._id === item._id);

      if (!existItem) {
        state.wishlistItems = [...state.wishlistItems, item];
      }
      return updateWishlist(state);
    },
    removeFromWishlist: (state, action) => {
      const id = action.payload;
      state.wishlistItems = state.wishlistItems.filter((x) => x._id !== id);
      return updateWishlist(state);
    },
    clearWishlist: (state) => {
      state.wishlistItems = [];
      return updateWishlist(state);
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
