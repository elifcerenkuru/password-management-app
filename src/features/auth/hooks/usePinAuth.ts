import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { clearError, setError } from "../slice/authSlice";
import { verifyPinThunk } from "../slice/authThunks";
import { PIN_LENGTH } from "../constants/authConstants";

export function usePinAuth() {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const [pin, setPin] = useState("");

  const isPinComplete = pin.length === PIN_LENGTH;

  const handlePinChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "").slice(0, PIN_LENGTH);

    if (error) {
      dispatch(clearError());
    }

    setPin(numericValue);
  };

  const handleSubmit = async () => {
    if (loading) return;

    if (!isPinComplete) {
      dispatch(setError("PIN 4 haneli olmalıdır."));
      return;
    }

    const result = await dispatch(verifyPinThunk(pin));

    if (verifyPinThunk.fulfilled.match(result)) {
      setPin("");
    }
  };

  return {
    pin,
    loading,
    error,
    isPinComplete,
    handlePinChange,
    handleSubmit,
  };
}
