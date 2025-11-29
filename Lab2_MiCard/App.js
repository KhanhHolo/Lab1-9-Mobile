import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { MaterialIcons, Entypo } from "@expo/vector-icons";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Avatar */}
      <Image source={require("./assets/22IT224.jpg")} style={styles.avatar} />

      {/* Tên và nghề nghiệp */}
      <Text style={styles.name}>Hoàng Lâm Phúc</Text>
      <Text style={styles.job}>Mobile Developer</Text>

      {/* Thông tin liên lạc */}
      <View style={styles.card}>
        <MaterialIcons name="email" size={24} color="#00bfff" />
        <Text style={styles.cardText}>hoanglamphuc@gmail.com</Text>
      </View>

      <View style={styles.card}>
        <Entypo name="phone" size={24} color="#00bfff" />
        <Text style={styles.cardText}>+84 123 456 789</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f25c02",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  job: {
    fontSize: 18,
    color: "#ecf0f1",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    width: "100%",
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
    alignItems: "center",
  },
  cardText: {
    marginLeft: 10,
    fontSize: 16,
    color: "#34495e",
  },
});
