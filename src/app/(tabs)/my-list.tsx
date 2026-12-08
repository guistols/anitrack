
import { AnimeCard } from "@/components/AnimeCard";
import { useMyList } from "@/hooks/useMyList";
import { WatchStatus } from "@/types/progress";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useMemo } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

const SECTIONS: {
  status: WatchStatus;
  title: string;
  color: string;
  description: string;
}[] = [
  {
    status: "watching",
    title: "Assistindo",
    color: "#8B5CF6",
    description: "Animes que você está acompanhando",
  },
  {
    status: "plan",
    title: "Quero assistir",
    color: "#3B82F6",
    description: "Animes que estão na sua lista",
  },
  {
    status: "completed",
    title: "Finalizado",
    color: "#10B981",
    description: "Animes que você já concluiu",
  },
];

export default function MyList() {
  const { list, loading, reload, toggle, progressById } = useMyList();
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const sections = useMemo(() => {
    return SECTIONS.map((section) => ({
      ...section,
      data: list.filter(
        (anime) =>
          progressById.get(anime.id)?.status === section.status
      ),
    })).filter((section) => section.data.length > 0);
  }, [list, progressById]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#8B5CF6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={sections}
        keyExtractor={(section) => section.status}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item: section }) => (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View
                style={[
                  styles.statusIndicator,
                  { backgroundColor: section.color },
                ]}
              />

              <View style={styles.sectionInfo}>
                <Text style={styles.sectionTitle}>
                  {section.title}
                </Text>
                <Text style={styles.sectionDescription}>
                  {section.description}
                </Text>
              </View>

              <View
                style={[
                  styles.countBadge,
                  { backgroundColor: `${section.color}20` },
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    { color: section.color },
                  ]}
                >
                  {section.data.length}
                </Text>
              </View>
            </View>
            <View style={styles.sectionList}>
              {section.data.map((anime) => (
                <AnimeCard
                  key={anime.id}
                  anime={anime}
                  saved
                  onToggleSaved={toggle}
                  progress={progressById.get(anime.id)}
                  onPress={(a) =>
                    router.push({
                      pathname: "/anime/[id]",
                      params: { id: String(a.id) },
                    })
                  }
                />
              ))}
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>
              Sua lista está vazia
            </Text>
            <Text style={styles.emptyText}>
              Busque um anime na Home e toque no marcador
              para salvar aqui.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  center: {
    flex: 1,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
  },

  list: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  section: {
    marginBottom: 28,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },

  statusIndicator: {
    width: 4,
    height: 38,
    borderRadius: 4,
  },

  sectionInfo: {
    flex: 1,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  sectionDescription: {
    color: "#9CA3AF",
    fontSize: 11,
    marginTop: 3,
  },

  countBadge: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: 9,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  countText: {
    fontSize: 13,
    fontWeight: "bold",
  },

  sectionList: {
    gap: 12,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 80,
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  emptyText: {
    color: "#9CA3AF",
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
  },
});
