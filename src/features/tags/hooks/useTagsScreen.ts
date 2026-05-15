import { useCallback, useState } from "react";
import { Alert } from "react-native";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { addTag, deleteTag, selectTags, updateTag } from "../slice/tagsSlice";
import { removeTagFromItems } from "../../items/slice/itemsSlice";
import { isTagNameDuplicate, validateTagName } from "../utils/tagValidation";

export function useTagsScreen() {
  const dispatch = useAppDispatch();
  const tags = useAppSelector(selectTags);

  const [name, setName] = useState("");
  const [addError, setAddError] = useState<string | null>(null);

  const [editingTagId, setEditingTagId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [editError, setEditError] = useState<string | null>(null);

  const handleNameChange = useCallback((value: string) => {
    setName(value);
    setAddError(null);
  }, []);

  const handleEditingNameChange = useCallback((value: string) => {
    setEditingName(value);
    setEditError(null);
  }, []);

  const handleAdd = useCallback(() => {
    const validationError = validateTagName(name);

    if (validationError) {
      setAddError(validationError);
      return;
    }

    if (isTagNameDuplicate(name, tags)) {
      setAddError("Bu etiket adı zaten mevcut.");
      return;
    }

    dispatch(addTag({ id: `tag-${Date.now()}`, name: name.trim() }));
    setName("");
    setAddError(null);
  }, [dispatch, name, tags]);

  const cancelEdit = useCallback(() => {
    setEditingTagId(null);
    setEditingName("");
    setEditError(null);
  }, []);

  const beginEdit = useCallback(
    (tagId: string) => {
      const tag = tags.find((item) => item.id === tagId);

      if (!tag) {
        return;
      }

      setEditingTagId(tag.id);
      setEditingName(tag.name);
      setEditError(null);
    },
    [tags],
  );

  const handleSaveEdit = useCallback(() => {
    if (!editingTagId) {
      return;
    }

    const validationError = validateTagName(editingName);

    if (validationError) {
      setEditError(validationError);
      return;
    }

    if (isTagNameDuplicate(editingName, tags, editingTagId)) {
      setEditError("Bu etiket adı zaten mevcut.");
      return;
    }

    dispatch(updateTag({ id: editingTagId, name: editingName.trim() }));
    cancelEdit();
  }, [cancelEdit, dispatch, editingName, editingTagId, tags]);

  const handleDelete = useCallback(
    (tagId: string) => {
      const tag = tags.find((item) => item.id === tagId);

      Alert.alert(
        "Etiketi sil",
        tag
          ? `"${tag.name}" etiketini silmek istediğine emin misin?`
          : "Bu etiketi silmek istediğine emin misin?",
        [
          { text: "İptal", style: "cancel" },
          {
            text: "Sil",
            style: "destructive",
            onPress: () => {
              if (editingTagId === tagId) {
                cancelEdit();
              }

              dispatch(deleteTag(tagId));
              dispatch(removeTagFromItems(tagId));
            },
          },
        ],
      );
    },
    [cancelEdit, dispatch, editingTagId, tags],
  );

  return {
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
  };
}
