import { createSlice } from '@reduxjs/toolkit';

const savedUser = JSON.parse(localStorage.getItem('spotify_user'));

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedUser || null, // { id, username, email, role }
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem('spotify_user', JSON.stringify(action.payload));
    },
    logoutUser: (state) => {
      state.user = null;
      localStorage.removeItem('spotify_user');
    },
  },
});

export const { setUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;