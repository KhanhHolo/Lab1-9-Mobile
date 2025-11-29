import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

const answers = [
  "Yes",
  "No",
  "Maybe",
  "Ask again later",
  "Definitely",
  "Absolutely not",
  "It is certain",
  "Cannot predict now",
];

export default function App() {
  const [answer, setAnswer] = useState("Tap me!");

  const shakeBall = () => {
    const randomIndex = Math.floor(Math.random() * answers.length);
    setAnswer(answers[randomIndex]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎱 Magic 8 Ball 🎱</Text>

      <TouchableOpacity
        onPress={shakeBall}
        style={styles.ballContainer}
        activeOpacity={0.8}
      >
        <Image
          source={require("./assets/magic8.png")}
          style={styles.ball}
          resizeMode="contain"
        />

        <View style={styles.textWrapper}>
          {/* THAY ĐỔI QUAN TRỌNG Ở ĐÂY:
              - adjustsFontSizeToFit: Tự động chỉnh cỡ chữ cho vừa khung
              - numberOfLines: Cho phép xuống tối đa 3 dòng
              - minimumFontScale: Không cho chữ bé quá 50% cỡ gốc
           */}
          <Text
            style={styles.answer}
            adjustsFontSizeToFit={true}
            numberOfLines={3}
            minimumFontScale={0.5}
          >
            {answer}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#34495e",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 30,
  },
  ballContainer: {
    width: 200,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  ball: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  textWrapper: {
    // Thu nhỏ vùng an toàn lại một chút để tránh chạm cạnh tam giác
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    // Xóa marginTop để chữ nằm chính giữa tâm, vì tam giác ngược đáy rất hẹp
    zIndex: 1,
  },
  answer: {
    fontSize: 14, // Cỡ chữ gốc (sẽ tự bé lại nếu text dài)
    color: "#dff9fb",
    fontWeight: "bold",
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
