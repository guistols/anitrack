import { EditProgressModal } from "@/components/EditProgressModal";
import { useAnimeDetails } from "@/hooks/useAnimeDetails";
import { useMyList } from "@/hooks/useMyList";
import { WATCH_STATUS_LABEL } from "@/types/progress";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AnimeDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const parsed = Number(id);
  const animeId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;

  const { anime, loading, error, retry } = useAnimeDetails(animeId);
  const { savedIds, progressById, reload, toggle, updateProgress } =
    useMyList();
  const [editing, setEditing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#8B5CF6" />
      </View>
    );
  }

  if (error || !anime) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {error ?? "Não foi possível carregar os detalhes."}
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={retry}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const saved = savedIds.has(anime.id);
  const progress = progressById.get(anime.id);

  const meta = [
    anime.score ? `Nota ${anime.score}` : "Sem nota",
    anime.episodes ? `${anime.episodes} eps` : null,
    anime.status,
  ]
    .filter(Boolean)
    .join(" • ");

  function handleRemove() {
    if (!anime) return;

    Alert.alert(
      "Remover da lista?",
      "Seu progresso e suas anotações deste anime serão apagados.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Remover",
          style: "destructive",
          onPress: () => toggle(anime),
        },
      ]
    );
  }

  return (
    <>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.container}
      >
        {anime.image ? (
          <Image source={{ uri: anime.image }} style={styles.poster} />
        ) : (
          <View style={styles.poster} />
        )}

        <Text style={styles.title}>{anime.title}</Text>
        <Text style={styles.meta}>{meta}</Text>

        {anime.genres.length > 0 && (
          <View style={styles.genres}>
            {anime.genres.map((genre) => (
              <View key={genre} style={styles.chip}>
                <Text style={styles.chipText}>{genre}</Text>
              </View>
            ))}
          </View>
        )}

        {!saved && (
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => toggle(anime)}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryText}>Adicionar à minha lista</Text>
          </TouchableOpacity>
        )}

        {saved && (
          <>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={() => setEditing(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryText}>Editar progresso</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.outlineButton]}
              onPress={handleRemove}
              activeOpacity={0.8}
            >
              <Text style={styles.outlineText}>Remover da minha lista</Text>
            </TouchableOpacity>
          </>
        )}

        {saved && progress && (
          <View style={styles.progressCard}>
            <Text style={styles.sectionTitle}>Meu progresso</Text>

            <View style={styles.progressRow}>
              <Text style={styles.progressLabel}>Status</Text>
              <Text style={styles.progressValue}>
                {WATCH_STATUS_LABEL[progress.status]}
              </Text>
            </View>

            <View style={styles.progressRow}>
              <Text style={styles.progressLabel}>Episódios</Text>
              <Text style={styles.progressValue}>
                {progress.episodesWatched}
                {anime.episodes ? ` / ${anime.episodes}` : ""}
              </Text>
            </View>

            <View style={styles.progressRow}>
              <Text style={styles.progressLabel}>Minha nota</Text>
              <Text style={styles.progressValue}>
                {progress.score ? `${progress.score}/10` : "Sem nota"}
              </Text>
            </View>

            {progress.notes ? (
              <Text style={styles.notes}>{progress.notes}</Text>
            ) : null}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sinopse</Text>
          <Text style={styles.synopsis}>
            {anime.synopsis ?? "Sem sinopse disponível."}
          </Text>
        </View>
      </ScrollView>

      {saved && progress && (
        <EditProgressModal
          visible={editing}
          anime={anime}
          progress={progress}
          onClose={() => setEditing(false)}
          onSave={(next) => updateProgress(anime.id, next)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#111827",
  },

  container: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 24,
  },

  center: {
    flex: 1,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  error: {
    color: "#F87171",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
  },

  retryButton: {
    backgroundColor: "#8B5CF6",
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  retryText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  poster: {
    width: 180,
    height: 260,
    borderRadius: 16,
    backgroundColor: "#1F2937",
    marginBottom: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },

  meta: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
  },

  genres: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginBottom: 24,
  },

  chip: {
    backgroundColor: "#1F2937",
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  chipText: {
    color: "#E5E7EB",
    fontSize: 12,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    alignSelf: "stretch",
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },

  primaryButton: {
    backgroundColor: "#8B5CF6",
    borderColor: "#8B5CF6",
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  outlineButton: {
    backgroundColor: "transparent",
    borderColor: "#8B5CF6",
  },

  outlineText: {
    color: "#A78BFA",
    fontSize: 15,
    fontWeight: "bold",
  },

  progressCard: {
    alignSelf: "stretch",
    backgroundColor: "#1F2937",
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 16,
    padding: 16,
    marginTop: 12,
  },

  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },

  progressLabel: {
    color: "#9CA3AF",
    fontSize: 14,
  },

  progressValue: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  notes: {
    color: "#D1D5DB",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#374151",
  },

  section: {
    alignSelf: "stretch",
    marginTop: 28,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  synopsis: {
    color: "#D1D5DB",
    fontSize: 14,
    lineHeight: 22,
  },
});