import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TrailsListScreen({ navigation }) {
  const [trails, setTrails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [favorites, setFavorites] = useState([]);

  const demoTrails = [
    {
      id: 1,
      name: "Sunset Peak",
      difficulty: "Moderate",
      length: 8.5, // km
      elevation: 620, // meters
      city: "Los Angeles",
      image:
        "https://i.pinimg.com/1200x/12/b7/70/12b770d7fa7169cc4bd3d9249b9d68b3.jpg",
      coordinates: [
        { lat: 34.2361, lng: -117.6537 },
        { lat: 34.2385, lng: -117.6592 },
        { lat: 34.2412, lng: -117.6625 },
      ],
    },
    {
      id: 2,
      name: "Rocky Ridge Trail",
      difficulty: "Hard",
      length: 12.2,
      elevation: 890,
      city: "Denver",
      image:
        "https://i.pinimg.com/1200x/6d/ac/1c/6dac1c3a29a7cd0fdca794940dffe9f1.jpg",
      coordinates: [
        { lat: 39.7392, lng: -104.9903 },
        { lat: 39.7415, lng: -104.9952 },
        { lat: 39.744, lng: -105.0001 },
      ],
    },
    {
      id: 3,
      name: "Lakeside Walk",
      difficulty: "Easy",
      length: 3.4,
      elevation: 120,
      city: "Seattle",
      image:
        "https://i.pinimg.com/1200x/f8/e0/fb/f8e0fba4cbdee45904ad24609443ad2b.jpg",
      coordinates: [
        { lat: 47.6062, lng: -122.3321 },
        { lat: 47.608, lng: -122.335 },
        { lat: 47.6105, lng: -122.3372 },
      ],
    },
  ];

  const loadFavorites = async () => {
    const saved = await AsyncStorage.getItem("favorites");
    if (saved) setFavorites(JSON.parse(saved));
  };

  const toggleFavorite = async (trailId) => {
    let updated;
    if (favorites.includes(trailId)) {
      updated = favorites.filter((id) => id !== trailId);
    } else {
      updated = [...favorites, trailId];
    }
    setFavorites(updated);
    await AsyncStorage.setItem("favorites", JSON.stringify(updated));
  };

  useEffect(() => {
    fetchTrails();
    loadFavorites();
  }, [search, difficulty]);

  const fetchTrails = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:3000/trails`, {
        params: {
          search,
          difficulty,
        },
      });
      setTrails(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // if (loading) {
  //   return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  // }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search trails..."
        style={styles.input}
        value={search}
        onChangeText={setSearch}
      />
      <View style={styles.filterRow}>
        {["All", "Easy", "Medium", "Hard"].map((level) => (
          <TouchableOpacity
            key={level}
            style={[
              styles.filterCard,
              difficulty === (level === "All" ? "" : level) &&
                styles.filterCardActive,
            ]}
            onPress={() => setDifficulty(level === "All" ? "" : level)}
          >
            <Text
              style={[
                styles.filterCardText,
                difficulty === (level === "All" ? "" : level) &&
                  styles.filterCardTextActive,
              ]}
            >
              {level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {trails.length > 0 ? (
        <FlatList
          data={trails}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("TrailDetails", { id: item.id })
              }
            >
              <View style={styles.card}>
                <Image source={{ uri: item.image_url }} style={styles.image} />
                <View style={styles.info}>
                  <Text style={styles.title}>{item.name}</Text>
                  <Text style={styles.text}>Difficulty: {item.difficulty}</Text>
                  <Text style={styles.text}>City: {item.city}</Text>
                </View>
                <TouchableOpacity
                  style={styles.starButton}
                  onPress={() => toggleFavorite(item.id)}
                >
                  <Text style={{ fontSize: 20 }}>
                    {favorites.includes(item.id) ? "⭐" : "☆"}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />
      ) : (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          No trails found
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 16,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    flexDirection: "row", // grid-like layout
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    minHeight: 160,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: "start",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text: {
    fontSize: 18,
    color: "#555",
    marginBottom: 4,
  },
  image: {
    width: 130,
    height: "100%",
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12,
    flexWrap: "wrap",
  },
  filterCard: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginHorizontal: 6,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  filterCardActive: {
    backgroundColor: "#bdc3c7", // رمادي لما يبقى Active
  },
  filterCardText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
  },
  filterCardTextActive: {
    color: "#fff", // الكتابة تبقى بيضا على الرمادي
  },
  starButton: {
    position: "absolute",
    right: 10,
    bottom: 10,
  },
});
