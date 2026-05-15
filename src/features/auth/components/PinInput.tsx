import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";
import { useAppTheme } from "../../../shared/theme/useAppTheme";

type PinInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  maxLength?: number;
  error?: boolean;
  autoFocus?: boolean;
  onSubmitEditing?: () => void;
  returnKeyType?: TextInputProps["returnKeyType"];
};

export default function PinInput({
  value,
  onChangeText,
  maxLength = 4,
  error = false,
  autoFocus = false,
  onSubmitEditing,
  returnKeyType,
}: PinInputProps) {
  const theme = useAppTheme();

  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="••••"
      placeholderTextColor={theme.colors.placeholder}
      keyboardType="number-pad"
      secureTextEntry
      maxLength={maxLength}
      autoFocus={autoFocus}
      onSubmitEditing={onSubmitEditing}
      returnKeyType={returnKeyType}
      style={[
        styles.input,
        {
          borderColor: error ? theme.colors.danger : theme.colors.border,
          color: theme.colors.textPrimary,
          backgroundColor: theme.colors.surface,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    height: 56,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 20,
    textAlign: "center",
    letterSpacing: 8,
    marginBottom: 12,
  },
});
