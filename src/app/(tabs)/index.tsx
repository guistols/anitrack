import { AnimeCard } from "@/components/AnimeCard";
import { useAnimeSearch } from "@/hooks/useAnimeSearch";
import { useMyList } from "@/hooks/useMyList";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Home() {
  const [query, setQuery] = useState("");
  const { results, loading, error, minChars } = useAnimeSearch(query);
  const { savedIds, reload, toggle } = useMyList();

  // Atualiza os marcadores quando voltar da aba "Minha lista"
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const trimmed = query.trim();

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar anime"
        placeholderTextColor="#6B7280"
        autoCapitalize="none"
        autoCorrect={false}
        value={query}
        onChangeText={setQuery}
      />

      {loading && <ActivityIndicator color="#8B5CF6" style={styles.loading} />}

      {error && <Text style={styles.error}>{error}</Text>}

      {!loading &&
        !error &&
        trimmed.length >= minChars &&
        results.length === 0 && (
          <Text style={styles.empty}>Nenhum anime encontrado.</Text>
        )}

      {trimmed.length < minChars && (
        <Text style={styles.empty}>
          Digite pelo menos {minChars} letras para buscar.
        </Text>
      )}

      <FlatList
        data={results}
        extraData={savedIds}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <AnimeCard
            anime={item}
            saved={savedIds.has(item.id)}
            onToggleSaved={toggle}
            onPress={(a) =>
              router.push({
                pathname: "/anime/[id]",
                params: { id: String(a.id) },
              })
            }
          />
        )}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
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

  input: {
    backgroundColor: "#1F2937",
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 12,
    height: 52,
    paddingHorizontal: 15,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 16,
  },

  loading: {
    marginVertical: 12,
  },

  error: {
    color: "#F87171",
    fontSize: 13,
    textAlign: "center",
    marginVertical: 12,
  },

  empty: {
    color: "#9CA3AF",
    fontSize: 13,
    textAlign: "center",
    marginVertical: 12,
  },

  list: {
    paddingBottom: 24,
  },
});