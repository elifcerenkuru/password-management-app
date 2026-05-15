import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { Tag } from "../../tags/types/tagTypes";

type Props = {
  tags: Tag[];
  selectedTagIds: string[];
  onToggleTag: (tagId: string) => void;
};

export default function TagSelector({
  tags,
  selectedTagIds,
  onToggleTag,
}: Props) {
  const theme = useAppTheme();

  if (tags.length === 0) return null;

  return (
    <>
      <Text style={[styles.label, { color: theme.colors.textPrimary }]}>
        Etiketler
      </Text>
      <View style={styles.chips}>
        {tags.map((tag) => {
          const selected = selectedTagIds.includes(tag.id);
          return (
            <Pressable
              key={tag.id}
              onPress={() => onToggleTag(tag.id)}
              style={[
                styles.chip,
                {
                  borderColor: theme.colors.primary,
                  backgroundColor: selected
                    ? theme.colors.primary
                    : theme.colors.background,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: selected ? theme.colors.white : theme.colors.primary,
                  },
                ]}
              >
                {tag.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 4,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
