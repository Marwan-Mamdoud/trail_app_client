import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import axios from "axios";
import { ActivityIndicator } from "react-native-web";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TrailDetailsScreen({ route }) {
  const { id } = route.params;
  const [trail, setTrail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    fetchTrail();

    checkFavorite(id);
  }, []);

  const checkFavorite = async (ID) => {
    try {
      const stored = await AsyncStorage.getItem("favorites");
      console.log("Stored favorites:", stored);

      const favs = stored ? JSON.parse(stored) : [];
      setFavorite(favs.includes(ID));
    } catch (err) {
      console.error("Error reading favorites", err);
    }
  };

  const toggleFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem("favorites");
      let favs = stored ? JSON.parse(stored) : [];

      console.log("Current favorites before toggle:", favs);
      if (favs.includes(trail.id)) {
        // لو موجود نشيله
        favs = favs.filter((id) => id !== trail.id);
        setFavorite(false);
      } else {
        // لو مش موجود نضيفه
        favs.push(trail.id);
        setFavorite(true);
      }

      await AsyncStorage.setItem("favorites", JSON.stringify(favs));
    } catch (err) {
      console.error("Error updating favorites", err);
    }
  };

  const fetchTrail = async () => {
    try {
      console.log(`Fetching trail with id: ${id}`);

      setLoading(true);
      const res = await axios.get(`http://localhost:3000/trails/${id}`);
      setTrail(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // const toggleFavorite = async () => {
  //   try {
  //     await axios.post(`http://10.0.2.2:4000/users/1/favorites/${id}`);
  //     setFavorite(!favorite);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <ScrollView style={styles.container}>
      {/* صورة التريل */}
      <Image source={{ uri: trail.image_url }} style={styles.image} />

      {/* العنوان */}
      <View style={styles.header}>
        <Text style={styles.title}>{trail.name}</Text>
        <Text style={styles.title}>
          {trail.name} {favorite ? "⭐" : ""}
        </Text>
        <TouchableOpacity
          style={[styles.favoriteBtn, favorite && styles.favoriteActive]}
          onPress={toggleFavorite}
        >
          <Text style={styles.favoriteText}>
            {favorite ? " Unfavorite " : " Add to Favorite "}
          </Text>
        </TouchableOpacity>
      </View>

      {/* معلومات التريل */}
      <View style={styles.infoCard}>
        <Text style={styles.label}>
          Difficulty: <Text style={styles.value}>{trail.difficulty}</Text>
        </Text>
        <Text style={styles.label}>
          City: <Text style={styles.value}>{trail.city}</Text>
        </Text>
        <Text style={styles.label}>
          Length: <Text style={styles.value}>{trail.length_km} km</Text>
        </Text>
        <Text style={styles.label}>
          Elevation: <Text style={styles.value}>{trail.elevation_m} m</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  image: {
    width: "100%",
    height: 440,
  },
  header: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  favoriteBtn: {
    backgroundColor: "#ecf0f1",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  favoriteActive: {
    backgroundColor: "#ff7675",
  },
  favoriteText: {
    color: "#2d3436",
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 20,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#636e72",
    marginBottom: 6,
  },
  value: {
    fontWeight: "400",
    color: "#2d3436",
  },
});
