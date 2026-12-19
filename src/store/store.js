import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../features/authSlice"; // ✅ исправили на authSlice

export const store = configureStore({
    reducer: {
        auth: authSlice // Теперь это будет работать, так как мы экспортировали .reducer
    }
})