import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { AppStackParamList } from "../../../app/navigation/types";

import ScreenContainer from "../../../shared/components/ScreenContainer";
import IconButton from "../../../shared/components/IconButton";
import ScreenHeader from "../../../shared/components/ScreenHeader";

import { useTagsScreen } from "../hooks/useTagsScreen";
import TagCreateForm from "../components/CreateForm";
import TagList from "../components/List";

export default function TagsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList, "Tags">>();

  const {
    tags,
    name,
    addError,
    editingTagId,
    editingName,
    editError,
    handleNameChange,
    handleEditingNameChange,
    handleAdd,
    beginEdit,
    cancelEdit,
    handleSaveEdit,
    handleDelete,
  } = useTagsScreen();

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <ScreenHeader
            title="Etiketler"
            subtitle="Kayıtlarınızı düzenlemek için etiketleri yönetin."
            leftElement={
              <IconButton
                iconName="arrow-back"
                size={26}
                onPress={() => navigation.goBack()}
              />
            }
          />

          <TagCreateForm
            name={name}
            addError={addError}
            onNameChange={handleNameChange}
            onAdd={handleAdd}
          />

          <TagList
            tags={tags}
            editingTagId={editingTagId}
            editingName={editingName}
            editError={editError}
            onEditingNameChange={handleEditingNameChange}
            onBeginEdit={beginEdit}
            onCancelEdit={cancelEdit}
            onSaveEdit={handleSaveEdit}
            onDelete={handleDelete}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    rowGap: 16,
  },
});
