import { useCallback, useEffect, useRef } from "react";
import { AppState, AppStateStatus } from "react-native";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { hideWarning, lock, showWarning } from "../slice/authSlice";
import { IDLE_TIMEOUT_MS, WARNING_AT_MS } from "../constants/authConstants";

export function useAppAutoLock() {
  const dispatch = useAppDispatch();
  const isUnlocked = useAppSelector((state) => state.auth.isUnlocked);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastActivityRef = useRef(Date.now());

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const resetActivity = useCallback(() => {
    if (!isUnlocked) return;
    lastActivityRef.current = Date.now();
    dispatch(hideWarning());
  }, [isUnlocked, dispatch]);

  useEffect(() => {
    if (!isUnlocked) {
      clearTimer();
      return;
    }

    lastActivityRef.current = Date.now();

    clearTimer();

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;

      if (elapsed >= IDLE_TIMEOUT_MS) {
        clearTimer();
        dispatch(lock());
      } else if (elapsed >= WARNING_AT_MS) {
        const remaining = Math.ceil((IDLE_TIMEOUT_MS - elapsed) / 1000);
        dispatch(showWarning(remaining));
      }
    }, 1000);

    return clearTimer;
  }, [isUnlocked, dispatch, clearTimer]);

  useEffect(() => {
    const handleAppStateChange = (nextState: AppStateStatus) => {
      if (nextState === "background" || nextState === "inactive") {
        clearTimer();
        dispatch(lock());
      }
    };

    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange,
    );
    return () => subscription.remove();
  }, [dispatch, clearTimer]);

  return { resetActivity };
}
