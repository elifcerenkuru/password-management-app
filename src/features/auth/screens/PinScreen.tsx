import React from "react";
import { StyleSheet, View } from "react-native";
import { usePinAuth } from "../hooks/usePinAuth";
import { PIN_LENGTH } from "../constants/authConstants";

import ScreenContainer from "../../../shared/components/ScreenContainer";
import ScreenHeader from "../../../shared/components/ScreenHeader";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import ErrorMessage from "../../../shared/components/ErrorMessage";
import PinInput from "../components/PinInput";

export default function PinScreen() {
  const { pin, loading, error, isPinComplete, handlePinChange, handleSubmit } =
    usePinAuth();

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <ScreenHeader
          title="PIN Girişi"
          subtitle="Uygulamaya devam etmek için 4 haneli PIN girin."
        />

        <PinInput
          value={pin}
          onChangeText={handlePinChange}
          maxLength={PIN_LENGTH}
          error={!!error}
          autoFocus
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
        />

        <ErrorMessage message={error} />

        <PrimaryButton
          title="Devam Et"
          onPress={handleSubmit}
          disabled={!isPinComplete}
          loading={loading}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
});
