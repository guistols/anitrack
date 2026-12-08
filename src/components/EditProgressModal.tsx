import { Anime } from "@/types/anime";
import { Progress, WATCH_STATUS_OPTIONS, WatchStatus } from "@/types/progress";
import { Minus, Plus } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  visible: boolean;
  anime: Anime;
  progress: Progress;
  onClose: () => void;
  onSave: (progress: Progress) => Promise<boolean>;
};

const SCORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function EditProgressModal({
  visible,
  anime,
  progress,
  onClose,
  onSave,
}: Props) {
  const [status, setStatus] = useState<WatchStatus>(progress.status);
  const [score, setScore] = useState<number | null>(progress.score);
  const [episodes, setEpisodes] = useState(String(progress.episodesWatched));
  const [notes, setNotes] = useState(progress.notes);
  const [saving, setSaving] = useState(false);

  const total = anime.episodes;

  useEffect(() => {
    if (visible) {
      setStatus(progress.status);
      setScore(progress.score);
      setEpisodes(String(progress.episodesWatched));
      setNotes(progress.notes);
    }
  }, [visible, progress]);

  function clampEpisodes(value: number) {
    const min = Math.max(0, value);
    return total ? Math.min(min, total) : min;
  }

  function handleStatus(next: WatchStatus) {
    setStatus(next);
    if (next === "completed" && total) {
      setEpisodes(String(total));
    }
  }

  function handleEpisodesText(text: string) {
    const digits = text.replace(/\D/g, "");
    if (digits === "") {
      setEpisodes("");
      return;
    }
    setEpisodes(String(clampEpisodes(parseInt(digits, 10))));
  }

  function changeEpisodes(delta: number) {
    const current = parseInt(episodes || "0", 10) || 0;
    setEpisodes(String(clampEpisodes(current + delta)));
  }

  async function handleSave() {
    if (saving) return;

    setSaving(true);
    const ok = await onSave({
      status,
      score,
      episodesWatched: clampEpisodes(parseInt(episodes || "0", 10) || 0),
      notes: notes.trim(),
    });
    setSaving(false);

    if (ok) onClose();
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Editar progresso</Text>
            <TouchableOpacity
              onPress={onClose}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel="Fechar"
            >
            </TouchableOpacity>
          </View>

          <Text style={styles.animeTitle} numberOfLines={1}>
            {anime.title}
          </Text>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.label}>Status</Text>
            <View style={styles.segmented}>
              {WATCH_STATUS_OPTIONS.map((option) => {
                const active = status === option.value;
                return (
                  <TouchableOpacity
                    key={option.value}
                    style={[styles.segment, active && styles.segmentActive]}
                    onPress={() => handleStatus(option.value)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        active && styles.segmentTextActive,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Avaliação (1 a 10)</Text>
            <View style={styles.scores}>
              {SCORES.map((value) => {
                const active = score === value;
                return (
                  <TouchableOpacity
                    key={value}
                    style={[styles.scoreChip, active && styles.scoreChipActive]}
                    onPress={() => setScore(active ? null : value)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.scoreText,
                        active && styles.scoreTextActive,
                      ]}
                    >
                      {value}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <Text style={styles.hint}>
              Toque na nota escolhida de novo para remover a avaliação.
            </Text>

            <Text style={styles.label}>Episódios assistidos</Text>
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepButton}
                onPress={() => changeEpisodes(-1)}
                accessibilityLabel="Diminuir episódio"
              >
                <Minus size={20} color="#FFFF"/>
              </TouchableOpacity>

              <TextInput
                style={styles.episodesInput}
                value={episodes}
                onChangeText={handleEpisodesText}
                keyboardType="number-pad"
                maxLength={5}
                selectTextOnFocus
              />

              <TouchableOpacity
                style={styles.stepButton}
                onPress={() => changeEpisodes(1)}
                accessibilityLabel="Aumentar episódio"

              >
                <Plus size={20} color="#FFFF"/>
              </TouchableOpacity>

              <Text style={styles.total}>
                {total ? `de ${total} eps` : "eps"}
              </Text>
            </View>

            <Text style={styles.label}>Descrição</Text>
            <TextInput
              style={styles.notesInput}
              value={notes}
              onChangeText={setNotes}
              placeholder="Escreva suas anotações sobre o anime"
              placeholderTextColor="#6B7280"
              multiline
              maxLength={500}
              textAlignVertical="top"
            />
            <Text style={styles.counter}>{notes.length}/500</Text>
          </ScrollView>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              disabled={saving}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.saveButton,
                saving && styles.saveButtonDisabled,
              ]}
              onPress={handleSave}
              disabled={saving}
            >
              <Text style={styles.saveText}>
                {saving ? "Salvando..." : "Salvar"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },

  sheet: {
    maxHeight: "90%",
    backgroundColor: "#1F2937",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: "#374151",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  animeTitle: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 8,
  },

  label: {
    color: "#E5E7EB",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 10,
  },

  segmented: {
    flexDirection: "row",
    gap: 8,
  },

  segment: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#374151",
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
  },

  segmentActive: {
    backgroundColor: "#8B5CF6",
    borderColor: "#8B5CF6",
  },

  segmentText: {
    color: "#9CA3AF",
    fontSize: 12,
    fontWeight: "600",
  },

  segmentTextActive: {
    color: "#FFFFFF",
  },

  scores: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  scoreChip: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#374151",
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
  },

  scoreChipActive: {
    backgroundColor: "#8B5CF6",
    borderColor: "#8B5CF6",
  },

  scoreText: {
    color: "#9CA3AF",
    fontSize: 14,
    fontWeight: "600",
  },

  scoreTextActive: {
    color: "#FFFFFF",
  },

  hint: {
    color: "#6B7280",
    fontSize: 11,
    marginTop: 8,
  },

  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  stepButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
  },

  episodesInput: {
    width: 72,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#374151",
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  total: {
    color: "#9CA3AF",
    fontSize: 13,
  },

  notesInput: {
    minHeight: 100,
    borderRadius: 12,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#374151",
    color: "#FFFFFF",
    fontSize: 14,
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 12,
  },

  counter: {
    color: "#6B7280",
    fontSize: 11,
    textAlign: "right",
    marginTop: 6,
  },

  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16,
  },

  button: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  cancelButton: {
    borderWidth: 1,
    borderColor: "#374151",
    backgroundColor: "transparent",
  },

  cancelText: {
    color: "#E5E7EB",
    fontSize: 15,
    fontWeight: "bold",
  },

  saveButton: {
    backgroundColor: "#8B5CF6",
  },

  saveButtonDisabled: {
    opacity: 0.6,
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});