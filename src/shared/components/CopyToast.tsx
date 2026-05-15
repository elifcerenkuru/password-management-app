import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../theme/useAppTheme";

type Props = {
  message: string | null;
};

export default function CopyToast({ message }: Props) {
  const theme = useAppTheme();

  if (!message) {
    return null;
  }

  return (
    <View style={[styles.toast, { backgroundColor: theme.colors.primary }]}>
      <Text style={[styles.toastText, { color: theme.colors.white }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    bottom: 24,
    left: 24,
    right: 24,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  toastText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
