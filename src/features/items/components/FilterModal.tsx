import React, { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { setSelectedTagIds } from "../slice/itemsSlice";
import { selectSelectedTagIds } from "../selectors/itemsSelectors";
import { selectTags } from "../../tags/slice/tagsSlice";
import { useAppTheme } from "../../../shared/theme/useAppTheme";

type FilterModalProps = {
  visible: boolean;
  onClose: () => void;
};

export default function FilterModal({ visible, onClose }: FilterModalProps) {
  const dispatch = useAppDispatch();
  const tags = useAppSelector(selectTags);
  const selectedTagIds = useAppSelector(selectSelectedTagIds);
  const { colors } = useAppTheme();

  const [draftSelectedTagIds, setDraftSelectedTagIds] = useState<string[]>([]);

  useEffect(() => {
    if (visible) {
      setDraftSelectedTagIds(selectedTagIds);
    }
  }, [visible, selectedTagIds]);

  const toggleDraftTag = (tagId: string) => {
    setDraftSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId],
    );
  };

  const handleApply = () => {
    dispatch(setSelectedTagIds(draftSelectedTagIds));
    onClose();
  };

  const handleClear = () => {
    setDraftSelectedTagIds([]);
    dispatch(setSelectedTagIds([]));
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalRoot}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={[styles.sheet, { backgroundColor: colors.surface }]}>
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Filtrele
          </Text>

          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            Etiketler
          </Text>

          <ScrollView
            contentContainerStyle={styles.chipContainer}
            showsVerticalScrollIndicator={false}
          >
            {tags.length === 0 && (
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Henüz etiket bulunmuyor.
              </Text>
            )}
            {tags.map((tag) => {
              const selected = draftSelectedTagIds.includes(tag.id);
              return (
                <TouchableOpacity
                  key={tag.id}
                  onPress={() => toggleDraftTag(tag.id)}
                  activeOpacity={0.7}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: selected ? colors.primary : colors.card,
                      borderColor: selected ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: selected ? colors.white : colors.textSecondary },
                    ]}
                  >
                    {tag.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <TouchableOpacity
              style={[
                styles.btn,
                styles.btnOutline,
                { borderColor: colors.border },
              ]}
              onPress={handleClear}
              activeOpacity={0.7}
            >
              <Text style={[styles.btnText, { color: colors.textSecondary }]}>
                Temizle
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, { backgroundColor: colors.primary }]}
              onPress={handleApply}
              activeOpacity={0.7}
            >
              <Text style={[styles.btnText, { color: colors.white }]}>
                Uygula
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 20,
    paddingBottom: 32,
    maxHeight: "75%",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 12,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingBottom: 16,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  chipText: {
    fontSize: 14,
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    borderTopWidth: 1,
    paddingTop: 16,
    marginTop: 4,
  },
  btn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  btnOutline: {
    borderWidth: 1,
  },
  btnText: {
    fontSize: 15,
    fontWeight: "600",
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
