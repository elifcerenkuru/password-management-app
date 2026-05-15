import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { verifyPin } from "../api/authApi";

export const verifyPinThunk = createAsyncThunk<
  void,
  string,
  { rejectValue: string }
>("auth/verifyPin", async (pin, { rejectWithValue }) => {
  try {
    const response = await verifyPin({ pin });
    if (!response.success) {
      return rejectWithValue("PIN yanlış.");
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message ?? "Sunucuya ulaşılamadı.";
      return rejectWithValue(message);
    }
    return rejectWithValue("Bir hata oluştu. Lütfen tekrar deneyin.");
  }
});
