import React from "react";
import { StyleSheet, Text } from "react-native";
import { useAppTheme } from "../theme/useAppTheme";

type ErrorMessageProps = {
  message?: string | null;
};

export default function ErrorMessage({ message }: ErrorMessageProps) {
  const theme = useAppTheme();

  if (!message) {
    return null;
  }

  return (
    <Text style={[styles.errorText, { color: theme.colors.danger }]}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  errorText: {
    fontSize: 14,
    marginBottom: 12,
    textAlign: "center",
  },
});
