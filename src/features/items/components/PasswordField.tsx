import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import ErrorMessage from "../../../shared/components/ErrorMessage";
import { copyToClipboard } from "../utils/copyToClipboard";
import ActionIcon from "./ActionIcon";

type Props = {
  value: string;
  error?: string;
  onChangeText: (value: string) => void;
  onCopy?: (message: string) => void;
};

export default function PasswordField({
  value,
  error,
  onChangeText,
  onCopy,
}: Props) {
  const theme = useAppTheme();
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <>
      <Text style={[styles.label, { color: theme.colors.textPrimary }]}>
        Şifre
      </Text>
      <View
        style={[
          styles.inputRow,
          {
            borderColor: error ? theme.colors.danger : theme.colors.border,
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Şifre"
          placeholderTextColor={theme.colors.placeholder}
          style={[styles.inputInner, { color: theme.colors.textPrimary }]}
          maxLength={250}
          secureTextEntry={!passwordVisible}
          returnKeyType="next"
        />
        <ActionIcon
          iconName={passwordVisible ? "eye-outline" : "eye-off-outline"}
          onPress={() => setPasswordVisible((v) => !v)}
          size={18}
        />
        {onCopy && value.trim() ? (
          <ActionIcon
            iconName="copy-outline"
            onPress={() => copyToClipboard(value.trim(), "Şifre", onCopy)}
            size={18}
          />
        ) : null}
      </View>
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
  inputRow: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingRight: 4,
  },
  inputInner: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 12,
  },
});
