import React from "react";
import { StyleSheet, View } from "react-native";
import { useAppSelector } from "./store/hooks";
import RootNavigator from "./navigation/RootNavigator";
import { useAppAutoLock } from "../features/auth/hooks/useAppAutoLock";
import AutoLockWarning from "../features/auth/components/AutoLockWarning";

export default function AppShell() {
  const { resetActivity } = useAppAutoLock();
  const warningVisible = useAppSelector((state) => state.auth.warningVisible);
  const secondsRemaining = useAppSelector(
    (state) => state.auth.secondsRemaining
  );

  return (
    <View
      style={styles.root}
      onStartShouldSetResponderCapture={() => {
        resetActivity();
        return false;
      }}
    >
      <RootNavigator />

      {warningVisible && (
        <View style={styles.warningOverlay} pointerEvents="none">
          <AutoLockWarning secondsRemaining={secondsRemaining} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  warningOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
});
