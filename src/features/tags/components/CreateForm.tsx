import React from "react";
import { Text, TextInput, View, StyleSheet } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import ErrorMessage from "../../../shared/components/ErrorMessage";

type Props = {
  name: string;
  addError: string | null;
  onNameChange: (value: string) => void;
  onAdd: () => void;
};

export default function TagCreateForm({
  name,
  addError,
  onNameChange,
  onAdd,
}: Props) {
  const theme = useAppTheme();

  const hasError = !!addError;

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface,
        },
      ]}
    >
      <Text style={[styles.sectionTitle, { color: theme.colors.textPrimary }]}>
        Yeni etiket ekle
      </Text>

      <TextInput
        value={name}
        onChangeText={onNameChange}
        placeholder="Örn. İş, Sosyal, Bankacılık"
        placeholderTextColor={theme.colors.placeholder}
        style={[
          styles.input,
          {
            borderColor: hasError ? theme.colors.danger : theme.colors.border,
            backgroundColor: theme.colors.background,
            color: theme.colors.textPrimary,
          },
        ]}
        maxLength={30}
        returnKeyType="done"
        onSubmitEditing={onAdd}
      />
      <ErrorMessage message={addError} />

      <PrimaryButton title="Ekle" onPress={onAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    rowGap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
});
