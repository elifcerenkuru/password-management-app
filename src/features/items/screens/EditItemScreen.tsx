import React from "react";
import { StyleSheet, Text } from "react-native";

import ScreenContainer from "../../../shared/components/ScreenContainer";
import ScreenHeader from "../../../shared/components/ScreenHeader";
import IconButton from "../../../shared/components/IconButton";
import CopyToast from "../../../shared/components/CopyToast";
import { useAppTheme } from "../../../shared/theme/useAppTheme";

import ItemForm from "../components/ItemForm";
import { useEditItemScreen } from "../hooks/useEditItemScreen";
import { useCopyFeedback } from "../hooks/useCopyFeedback";

export default function EditItemScreen() {
  const { item, handleSubmit, handleGoBack } = useEditItemScreen();
  const { copyFeedback, showCopyFeedback } = useCopyFeedback();
  const theme = useAppTheme();

  const backButton = (
    <IconButton
      iconName="arrow-back-outline"
      size={24}
      onPress={handleGoBack}
    />
  );

  if (!item) {
    return (
      <ScreenContainer>
        <ScreenHeader title="Kaydı Düzenle" leftElement={backButton} />
        <Text style={[styles.notFound, { color: theme.colors.textSecondary }]}>
          Kayıt bulunamadı.
        </Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Kaydı Düzenle"
        subtitle="Kayıt bilgilerini güncelleyin."
        leftElement={backButton}
      />
      <ItemForm
        initialValues={{
          name: item.name,
          password: item.password,
          description: item.description,
          tagIds: item.tagIds,
        }}
        submitLabel="Güncelle"
        onSubmit={handleSubmit}
        onCopy={showCopyFeedback}
      />

      <CopyToast message={copyFeedback} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  notFound: {
    flex: 1,
    textAlign: "center",
    marginTop: 48,
    fontSize: 16,
  },
});
