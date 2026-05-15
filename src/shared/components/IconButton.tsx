import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../theme/useAppTheme";

type IconButtonProps = {
  iconName: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  size?: number;
  buttonSize?: number;
};

export default function IconButton({
  iconName,
  onPress,
  size = 20,
  buttonSize = 60,
}: IconButtonProps) {
  const theme = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          width: buttonSize,
          height: buttonSize,
          borderRadius: buttonSize * 0.2,
          backgroundColor: theme.colors.background,
        },
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name={iconName} size={size} color={theme.colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.8,
  },
});
