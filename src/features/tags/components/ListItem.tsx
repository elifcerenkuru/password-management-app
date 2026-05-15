import React from "react";
import { Text, TextInput, View, StyleSheet } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import ErrorMessage from "../../../shared/components/ErrorMessage";
import { Tag } from "../types/tagTypes";
import TagActionIcon from "./Icon";

type Props = {
  tag: Tag;
  isEditing: boolean;
  editingName: string;
  editError: string | null;
  onEditingNameChange: (value: string) => void;
  onBeginEdit: (tagId: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  onDelete: (tagId: string) => void;
};

export default function TagListItem({
  tag,
  isEditing,
  editingName,
  editError,
  onEditingNameChange,
  onBeginEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: Props) {
  const theme = useAppTheme();

  if (isEditing) {
    return (
      <View style={styles.row}>
        <View style={styles.rowMain}>
          <TextInput
            value={editingName}
            onChangeText={onEditingNameChange}
            placeholder="Etiket adı"
            placeholderTextColor={theme.colors.placeholder}
            style={[
              styles.input,
              {
                borderColor: editError
                  ? theme.colors.danger
                  : theme.colors.border,
                backgroundColor: theme.colors.background,
                color: theme.colors.textPrimary,
              },
            ]}
            maxLength={30}
            returnKeyType="done"
            onSubmitEditing={onSaveEdit}
          />
          <ErrorMessage message={editError} />
        </View>

        <View style={styles.actions}>
          <TagActionIcon
            name="close-outline"
            size={20}
            color={theme.colors.textSecondary}
            onPress={onCancelEdit}
          />
          <TagActionIcon
            name="checkmark-outline"
            size={20}
            onPress={onSaveEdit}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.row}>
      <View style={styles.rowMain}>
        <Text style={[styles.tagName, { color: theme.colors.textPrimary }]}>
          {tag.name}
        </Text>
      </View>

      <View style={styles.actions}>
        <TagActionIcon
          name="pencil-outline"
          onPress={() => onBeginEdit(tag.id)}
        />
        <TagActionIcon
          name="trash-outline"
          color={theme.colors.danger}
          onPress={() => onDelete(tag.id)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    columnGap: 12,
    paddingVertical: 8,
  },
  rowMain: {
    flex: 1,
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  tagName: {
    fontSize: 15,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
});
