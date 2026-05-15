import React from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useAppDispatch } from "../../../app/store/hooks";
import { AppStackParamList } from "../../../app/navigation/types";
import ScreenContainer from "../../../shared/components/ScreenContainer";
import ScreenHeader from "../../../shared/components/ScreenHeader";
import IconButton from "../../../shared/components/IconButton";

import { createItemThunk } from "../slice/itemsThunks";
import { ItemFormValues } from "../utils/itemValidation";
import ItemForm from "../components/ItemForm";

const EMPTY_VALUES: ItemFormValues = {
  name: "",
  password: "",
  description: "",
  tagIds: [],
};

export default function AddItemScreen() {
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList, "AddItem">>();

  const handleSubmit = async (values: ItemFormValues) => {
    const newItem = {
      id: `item-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...values,
    };
    try {
      await dispatch(createItemThunk(newItem)).unwrap();
      navigation.goBack();
    } catch {
      Alert.alert("Hata", "Kayıt oluşturulamadı. Lütfen tekrar deneyin.");
    }
  };

  return (
    <ScreenContainer>
      <ScreenHeader
        title="Yeni Kayıt"
        subtitle="Yeni bir şifre kaydı ekleyin."
        leftElement={
          <IconButton
            iconName="arrow-back-outline"
            size={24}
            onPress={() => navigation.goBack()}
          />
        }
      />
      <ItemForm
        initialValues={EMPTY_VALUES}
        submitLabel="Kaydet"
        onSubmit={handleSubmit}
      />
    </ScreenContainer>
  );
}
