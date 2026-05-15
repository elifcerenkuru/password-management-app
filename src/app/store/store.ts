import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../features/auth/slice/authSlice";
import tagsReducer from "../../features/tags/slice/tagsSlice";
import itemsReducer from "../../features/items/slice/itemsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tags: tagsReducer,
    items: itemsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
