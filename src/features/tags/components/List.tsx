import React from "react";
import { Text, View, StyleSheet } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { Tag } from "../types/tagTypes";
import TagListItem from "./ListItem";
import TagsEmptyState from "./EmptyState";

type Props = {
  tags: Tag[];
  editingTagId: string | null;
  editingName: string;
  editError: string | null;
  onEditingNameChange: (value: string) => void;
  onBeginEdit: (tagId: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  onDelete: (tagId: string) => void;
};

export default function TagList({
  tags,
  editingTagId,
  editingName,
  editError,
  onEditingNameChange,
  onBeginEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: Props) {
  const theme = useAppTheme();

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
        Mevcut etiketler
      </Text>

      {tags.length === 0 ? (
        <TagsEmptyState />
      ) : (
        tags.map((tag) => (
          <TagListItem
            key={tag.id}
            tag={tag}
            isEditing={editingTagId === tag.id}
            editingName={editingName}
            editError={editError}
            onEditingNameChange={onEditingNameChange}
            onBeginEdit={onBeginEdit}
            onCancelEdit={onCancelEdit}
            onSaveEdit={onSaveEdit}
            onDelete={onDelete}
          />
        ))
      )}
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
});
