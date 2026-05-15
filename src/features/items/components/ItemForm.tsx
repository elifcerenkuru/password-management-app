import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import { useAppSelector } from "../../../app/store/hooks";
import NameField from "./NameField";
import PasswordField from "./PasswordField";
import DescriptionField from "./DescriptionField";
import TagSelector from "./TagSelector";
import {
  hasErrors,
  ItemFormErrors,
  ItemFormValues,
  validateItemForm,
} from "../utils/itemValidation";

type Props = {
  initialValues: ItemFormValues;
  submitLabel: string;
  onSubmit: (values: ItemFormValues) => void;
  onCopy?: (message: string) => void;
};

export default function ItemForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCopy,
}: Props) {
  const theme = useAppTheme();
  const tags = useAppSelector((state) => state.tags.tags);

  const [values, setValues] = useState<ItemFormValues>(initialValues);
  const [errors, setErrors] = useState<ItemFormErrors>({});

  const handleTextChange = (field: keyof ItemFormValues) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const toggleTag = (tagId: string) => {
    setValues((prev) => ({
      ...prev,
      tagIds: prev.tagIds.includes(tagId)
        ? prev.tagIds.filter((id) => id !== tagId)
        : [...prev.tagIds, tagId],
    }));
  };

  const handleSubmit = () => {
    const trimmed: ItemFormValues = {
      ...values,
      name: values.name.trim(),
      password: values.password.trim(),
      description: values.description.trim(),
    };
    const validation = validateItemForm(trimmed);
    if (hasErrors(validation)) {
      setErrors(validation);
      return;
    }
    onSubmit(trimmed);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.card,
            {
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.surface,
            },
          ]}
        >
          <NameField
            value={values.name}
            error={errors.name}
            onChangeText={handleTextChange("name")}
            onCopy={onCopy}
          />

          <PasswordField
            value={values.password}
            error={errors.password}
            onChangeText={handleTextChange("password")}
            onCopy={onCopy}
          />

          <DescriptionField
            value={values.description}
            error={errors.description}
            onChangeText={handleTextChange("description")}
          />

          <TagSelector
            tags={tags}
            selectedTagIds={values.tagIds}
            onToggleTag={toggleTag}
          />
        </View>

        <PrimaryButton title={submitLabel} onPress={handleSubmit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    rowGap: 16,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    rowGap: 8,
  },
});
