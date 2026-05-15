import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import ErrorMessage from "../../../shared/components/ErrorMessage";
import ListSkeleton from "./ListSkeleton";

type StateProps = {
  type: "loading" | "error" | "empty" | "noResults";
  errorMessage?: string | null;
  onRetry?: () => void;
};

export default function State({ type, errorMessage, onRetry }: StateProps) {
  const theme = useAppTheme();

  if (type === "loading") {
    return <ListSkeleton />;
  }

  if (type === "error") {
    return (
      <View style={styles.container}>
        <ErrorMessage message={errorMessage} />
        {onRetry && <PrimaryButton title="Tekrar Dene" onPress={onRetry} />}
      </View>
    );
  }

  if (type === "noResults") {
    return (
      <View style={styles.container}>
        <Text style={[styles.emptyTitle, { color: theme.colors.textPrimary }]}>
          Sonuç bulunamadı
        </Text>
        <Text style={[styles.emptySubtitle, { color: theme.colors.textSecondary }]}>
          Arama veya filtre kriterlerinize uygun kayıt yok.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.emptyTitle, { color: theme.colors.textPrimary }]}>
        Henüz kayıt bulunmuyor
      </Text>
      <Text style={[styles.emptySubtitle, { color: theme.colors.textSecondary }]}>
        Yeni kayıt eklediğinde burada görünecek.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
  },
});