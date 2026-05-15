import React from "react";
import { StyleSheet, View } from "react-native";
import { useAppTheme } from "../../../shared/theme/useAppTheme";

const CARD_COUNT = 5;

function SkeletonCard() {
  const theme = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.row}>
        <View style={[styles.block, styles.flex, { height: 18 }]} />
        <View style={[styles.block, styles.icon]} />
      </View>

      <View style={[styles.row, styles.infoBlock]}>
        <View style={[styles.block, styles.flex, { height: 16 }]} />
        <View style={[styles.block, styles.icon]} />
        <View style={[styles.block, styles.icon]} />
      </View>

      <View style={styles.infoBlock}>
        <View style={[styles.block, { height: 14 }]} />
        <View
          style={[styles.block, { height: 14, width: "75%", marginTop: 6 }]}
        />
      </View>

      <View style={styles.infoBlock}>
        <View style={[styles.block, { height: 14, width: "50%" }]} />
      </View>
    </View>
  );
}

export default function ListSkeleton() {
  return (
    <>
      {Array.from({ length: CARD_COUNT }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  flex: {
    flex: 1,
  },
  infoBlock: {
    marginTop: 10,
  },
  block: {
    backgroundColor: "#ccc",
    borderRadius: 4,
  },
  icon: {
    width: 24,
    height: 24,
  },
});
