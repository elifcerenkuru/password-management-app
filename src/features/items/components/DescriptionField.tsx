import React from "react";
import { StyleSheet, Text, TextInput } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import ErrorMessage from "../../../shared/components/ErrorMessage";

type Props = {
  value: string;
  error?: string;
  onChangeText: (value: string) => void;
};

export default function DescriptionField({
  value,
  error,
  onChangeText,
}: Props) {
  const theme = useAppTheme();

  return (
    <>
      <Text style={[styles.label, { color: theme.colors.textPrimary }]}>
        Açıklama
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Açıklama (isteğe bağlı)"
        placeholderTextColor={theme.colors.placeholder}
        style={[
          styles.input,
          styles.multiline,
          {
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.background,
            color: theme.colors.textPrimary,
          },
        ]}
        maxLength={5000}
        multiline
        returnKeyType="done"
      />
      <ErrorMessage message={error} />
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  multiline: {
    height: 100,
    paddingTop: 12,
    textAlignVertical: "top",
  },
});
