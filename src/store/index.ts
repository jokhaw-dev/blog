import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./apislice";

export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false
    }).concat(apiSlice.middleware)
});;

export type AppState = ReturnType<typeof store.getState>;