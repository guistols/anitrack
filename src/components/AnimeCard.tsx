
import { Anime } from "@/types/anime";
import { Progress } from "@/types/progress";
import { Star } from "lucide-react-native";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Props = {
  anime: Anime;
  saved: boolean;
  progress?: Progress;
  onToggleSaved: (anime: Anime) => void;
  onPress?: (anime: Anime) => void;
};

export function AnimeCard({
  anime,
  saved,
  progress,
  onToggleSaved,
  onPress,
}: Props) {
  const watched = progress?.episodesWatched ?? 0;
  const total = anime.episodes ?? 0;

  const percentage =
    total > 0 ? Math.min((watched / total) * 100, 100) : 0;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => onPress?.(anime)}
    >
      <View style={styles.content}>
        {anime.image ? (
          <Image source={{ uri: anime.image }} style={styles.poster} />
        ) : (
          <View style={styles.poster} />
        )}

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {anime.title}
          </Text>

          <Text style={styles.meta} numberOfLines={1}>
            {anime.genres.join(", ")}
          </Text>

          <Text style={styles.meta}>
            {total > 0 ? `${total} episódios` : "Episódios não informados"}
          </Text>
        </View>

        {/* Informações pessoais */}
        <View style={styles.progressInfo}>
          <View style={styles.rating}>
            <Star size={15} color="#FBBF24" fill="#FBBF24" />
            <Text style={styles.ratingText}>
              {progress?.score != null ? progress.score : "--"}
            </Text>
          </View>

          <View style={styles.episodes}>
            <Text style={styles.episodesNumber}>
              {watched}
              <Text style={styles.episodesTotal}>
                {total > 0 ? `/${total}` : ""}
              </Text>
            </Text>
            <Text style={styles.episodesLabel}>Episódios</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() => onToggleSaved(anime)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityLabel={
            saved ? "Remover da minha lista" : "Adicionar à minha lista"
          }
          style={styles.saveButton}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1F2937",
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },

  content: {
    flexDirection: "row",
    alignItems: "center",
  },

  poster: {
    width: 65,
    height: 92,
    borderRadius: 10,
    backgroundColor: "#111827",
  },

  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
    gap: 5,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  meta: {
    color: "#9CA3AF",
    fontSize: 11,
  },

  progressInfo: {
    alignItems: "flex-end",
    justifyContent: "center",
    marginLeft: 8,
    gap: 12,
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  ratingText: {
    color: "#FBBF24",
    fontSize: 14,
    fontWeight: "bold",
  },

  episodes: {
    alignItems: "flex-end",
  },

  episodesNumber: {
    color: "#A78BFA",
    fontSize: 17,
    fontWeight: "bold",
  },

  episodesTotal: {
    color: "#9CA3AF",
    fontSize: 12,
    fontWeight: "normal",
  },

  episodesLabel: {
    color: "#9CA3AF",
    fontSize: 10,
    marginTop: 2,
  },

  saveButton: {
    marginLeft: 8,
    alignSelf: "flex-start",
  },

  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 10,
  },

  progressBackground: {
    flex: 1,
    height: 5,
    backgroundColor: "#374151",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#8B5CF6",
    borderRadius: 10,
  },

  percentage: {
    color: "#A78BFA",
    fontSize: 10,
    fontWeight: "bold",
    width: 32,
    textAlign: "right",
  },
});
