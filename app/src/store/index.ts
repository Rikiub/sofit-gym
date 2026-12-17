import { configureStore } from "@reduxjs/toolkit";

import { authReducer } from "./auth/authSlice";
import { fisicoReducer } from "./fisico/fisicoSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    fisico: fisicoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
