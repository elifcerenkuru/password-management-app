import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { verifyPinThunk } from "./authThunks";
import { AUTO_LOCK_WARNING_SECONDS } from "../constants/authConstants";

type AuthState = {
  isUnlocked: boolean;
  loading: boolean;
  error: string | null;
  warningVisible: boolean;
  secondsRemaining: number;
};

const initialState: AuthState = {
  isUnlocked: false,
  loading: false,
  error: null,
  warningVisible: false,
  secondsRemaining: AUTO_LOCK_WARNING_SECONDS,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    lock: (state) => {
      state.isUnlocked = false;
      state.warningVisible = false;
      state.secondsRemaining = AUTO_LOCK_WARNING_SECONDS;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    showWarning: (state, action: PayloadAction<number>) => {
      state.warningVisible = true;
      state.secondsRemaining = action.payload;
    },
    hideWarning: (state) => {
      state.warningVisible = false;
      state.secondsRemaining = AUTO_LOCK_WARNING_SECONDS;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifyPinThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyPinThunk.fulfilled, (state) => {
        state.loading = false;
        state.isUnlocked = true;
        state.error = null;
      })
      .addCase(verifyPinThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Bir hata oluştu. Lütfen tekrar deneyin.";
      });
  },
});

export const { lock, setError, clearError, showWarning, hideWarning } =
  authSlice.actions;
export default authSlice.reducer;
