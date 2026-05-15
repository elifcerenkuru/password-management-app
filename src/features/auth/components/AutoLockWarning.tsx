import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../../../shared/theme/useAppTheme";

type Props = {
  secondsRemaining: number;
};

export default function AutoLockWarning({ secondsRemaining }: Props) {
  const theme = useAppTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.danger }]}>
      <Text style={[styles.title, { color: theme.colors.white }]}>
        Oturum Kapanıyor
      </Text>
      <Text style={[styles.body, { color: theme.colors.white }]}>
        {secondsRemaining} saniye içinde otomatik kilitlenecek. Devam etmek için
        ekrana dokun.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },
  body: {
    fontSize: 13,
    lineHeight: 18,
  },
});
