import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import IconButton from "../../../shared/components/IconButton";

type HeaderProps = {
  totalCount: number;
  visibleCount: number;
  onAddPress: () => void;
  onTagsPress: () => void;
  onLockPress: () => void;
};

export default function Header({
  totalCount,
  visibleCount,
  onAddPress,
  onTagsPress,
  onLockPress,
}: HeaderProps) {
  const theme = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={[styles.title, { color: theme.colors.primary }]}>
          Kayıtlar
        </Text>

        <View style={styles.actions}>
          <IconButton iconName="duplicate-outline" onPress={onAddPress} />
          <IconButton iconName="pricetag-outline" onPress={onTagsPress} />
          <IconButton iconName="lock-closed-outline" onPress={onLockPress} />
        </View>
      </View>

      <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
        Toplam {totalCount} kayıt içinden {visibleCount} tanesi gösteriliyor.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    flex: 1,
    fontSize: 32,
    fontWeight: "700",
    marginRight: 12,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
