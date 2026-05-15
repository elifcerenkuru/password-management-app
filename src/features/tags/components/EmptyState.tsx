import React from "react";
import { Text, StyleSheet } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";

export default function TagsEmptyState() {
  const theme = useAppTheme();

  return (
    <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
      Henüz bir etiket yok.
    </Text>
  );
}

const styles = StyleSheet.create({
  emptyText: {
    fontSize: 14,
  },
});
