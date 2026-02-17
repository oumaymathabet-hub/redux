import { configureStore } from '@reduxjs/toolkit'
import todoslice from './todoslice/todoslice';

export const store = configureStore({
  reducer: {
    todo: todoslice,

  },
})