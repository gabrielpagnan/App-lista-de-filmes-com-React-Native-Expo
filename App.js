import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();
const MOVIES_URL = "https://reactnative.dev/movies.json";

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={[styles.screen, styles.centerScreen]}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>React Native / Expo</Text>
        <Text style={styles.title}>App Lista de Filmes</Text>
        <Text style={styles.description}>
          Exemplo com React Navigation e consumo de API REST usando fetch.
        </Text>
      </View>

      <View style={styles.actions}>
        <Button
          title="Ir para detalhes"
          onPress={() => navigation.navigate("Details")}
          color="#1d4ed8"
        />
        <Pressable
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("Movies")}
        >
          <Text style={styles.secondaryButtonText}>Listar filmes</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function DetailsScreen({ navigation }) {
  return (
    <SafeAreaView style={[styles.screen, styles.centerScreen]}>
      <View style={styles.panel}>
        <Text style={styles.title}>Details Screen</Text>
        <Text style={styles.description}>
          Esta tela demonstra a navegacao por pilha e permite abrir a tela que
          consome dados on-line.
        </Text>
      </View>

      <View style={styles.actions}>
        <Button
          title="Listar filmes"
          onPress={() => navigation.navigate("Movies")}
          color="#1d4ed8"
        />
        <Button title="Voltar para home" onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
}

function MoviesScreen() {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  const getMovies = async () => {
    try {
      setError(null);
      setLoading(true);

      const response = await fetch(MOVIES_URL);

      if (!response.ok) {
        throw new Error("Nao foi possivel carregar os filmes.");
      }

      const json = await response.json();
      setData(json.movies);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.listHeader}>
        <Text style={styles.title}>Filmes</Text>
        <Text style={styles.description}>
          Dados carregados da API REST do React Native.
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.centeredContent}>
          <ActivityIndicator size="large" color="#1d4ed8" />
          <Text style={styles.loadingText}>Carregando filmes...</Text>
        </View>
      ) : error ? (
        <View style={styles.centeredContent}>
          <Text style={styles.errorText}>{error}</Text>
          <Button title="Tentar novamente" onPress={getMovies} />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.movieItem}>
              <Text style={styles.movieTitle}>{item.title}</Text>
              <Text style={styles.movieYear}>{item.releaseYear}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: "#f8fafc" },
          headerTitleStyle: { fontWeight: "700" },
          headerTintColor: "#0f172a",
          contentStyle: { backgroundColor: "#f8fafc" },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Inicio" }}
        />
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: "Detalhes" }}
        />
        <Stack.Screen
          name="Movies"
          component={MoviesScreen}
          options={{ title: "Lista de filmes" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 24,
  },
  centerScreen: {
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    justifyContent: "center",
    gap: 12,
    maxWidth: 520,
    width: "100%",
  },
  panel: {
    justifyContent: "center",
    gap: 12,
    maxWidth: 520,
    width: "100%",
  },
  eyebrow: {
    color: "#1d4ed8",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: {
    color: "#0f172a",
    fontSize: 30,
    fontWeight: "800",
  },
  description: {
    color: "#475569",
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    gap: 12,
    marginTop: 24,
    maxWidth: 520,
    width: "100%",
  },
  secondaryButton: {
    alignItems: "center",
    borderColor: "#1d4ed8",
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 12,
  },
  secondaryButtonText: {
    color: "#1d4ed8",
    fontSize: 16,
    fontWeight: "700",
  },
  listHeader: {
    marginBottom: 16,
    gap: 8,
  },
  centeredContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: {
    color: "#475569",
    fontSize: 16,
  },
  errorText: {
    color: "#b91c1c",
    fontSize: 16,
    textAlign: "center",
  },
  listContent: {
    gap: 12,
    paddingBottom: 24,
  },
  movieItem: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
  movieTitle: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "700",
  },
  movieYear: {
    color: "#64748b",
    fontSize: 15,
    marginTop: 4,
  },
});
