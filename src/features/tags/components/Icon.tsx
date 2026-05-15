import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useAppTheme } from "../../../shared/theme/useAppTheme";

type Props = {
  name: keyof typeof Ionicons.glyphMap;
  color?: string;
  size?: number;
  onPress: () => void;
};

export default function TagActionIcon({ name, color, size = 18, onPress }: Props) {
  const theme = useAppTheme();
  const resolvedColor = color ?? theme.colors.primary;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.icon, pressed && styles.pressed]}
    >
      <Ionicons name={name} size={size} color={resolvedColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: {
    padding: 6,
  },
  pressed: {
    opacity: 0.5,
  },
});
