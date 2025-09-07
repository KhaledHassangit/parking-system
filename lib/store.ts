import { configureStore } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import { parkingApi } from "./api"
import authSlice from "./slices/authSlice"
import uiSlice from "./slices/uiSlice"

export const store = configureStore({
  reducer: {
    [parkingApi.reducerPath]: parkingApi.reducer,
    auth: authSlice,
    ui: uiSlice,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(parkingApi.middleware),
})

setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
