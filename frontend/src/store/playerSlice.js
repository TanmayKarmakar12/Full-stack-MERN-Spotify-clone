import { createSlice } from '@reduxjs/toolkit';

const playerSlice = createSlice({
  name: 'player',
  initialState: {
    currentTrack: null,
    queue: [],
    isPlaying: false,
  },
  reducers: {
    playTrack: (state, action) => {
      state.currentTrack = action.payload.track;
      if (action.payload.queue) state.queue = action.payload.queue;
      state.isPlaying = true;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    playNext: (state) => {
      const idx = state.queue.findIndex(t => t._id === state.currentTrack?._id);
      if (idx !== -1 && idx + 1 < state.queue.length) {
        state.currentTrack = state.queue[idx + 1];
        state.isPlaying = true;
      }
    },
    playPrev: (state) => {
      const idx = state.queue.findIndex(t => t._id === state.currentTrack?._id);
      if (idx !== -1 && idx - 1 >= 0) {
        state.currentTrack = state.queue[idx - 1];
        state.isPlaying = true;
      }
    },
  },
});

export const { playTrack, togglePlay, playNext, playPrev } = playerSlice.actions;
export default playerSlice.reducer;