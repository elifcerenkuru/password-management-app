import { useCallback } from "react";
import { Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { AppStackParamList } from "../../../app/navigation/types";
import { updateItemThunk } from "../slice/itemsThunks";
import { Item } from "../types/itemTypes";
import { ItemFormValues } from "../utils/itemValidation";

type Props = NativeStackScreenProps<AppStackParamList, "EditItem">;

export function useEditItemScreen() {
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList, "EditItem">>();
  const route = useRoute<Props["route"]>();

  const { itemId } = route.params;
  const item = useAppSelector((state) =>
    state.items.items.find((i) => i.id === itemId),
  );

  const handleSubmit = useCallback(
    async (values: ItemFormValues) => {
      if (!item) return;
      const updatedItem: Item = {
        id: itemId,
        createdAt: item.createdAt,
        ...values,
      };
      try {
        await dispatch(updateItemThunk(updatedItem)).unwrap();
        navigation.goBack();
      } catch {
        Alert.alert("Hata", "Kayıt güncellenemedi. Lütfen tekrar deneyin.");
      }
    },
    [dispatch, item, itemId, navigation],
  );

  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return { item, handleSubmit, handleGoBack };
}
