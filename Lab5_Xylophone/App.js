import React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
} from "react-native";
import { Audio } from "expo-av";

export default function App() {
  const playSound = async (soundFile) => {
    try {
      const { sound } = await Audio.Sound.createAsync(soundFile);
      await sound.playAsync();
    } catch (error) {
      console.log("Không thể phát âm thanh", error);
    }
  };

  const XylophoneKey = ({ color, soundFile, note }) => {
    return (
      <TouchableOpacity
        style={[styles.key, { backgroundColor: color }]}
        onPress={() => playSound(soundFile)}
        activeOpacity={0.7}
      >
        <Text style={styles.text}>{note}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.xylophoneContainer}>
        <XylophoneKey
          color="#F44336"
          soundFile={require("./assets/note1.wav")}
          note="C"
        />
        <XylophoneKey
          color="#FF9800"
          soundFile={require("./assets/note2.wav")}
          note="D"
        />
        <XylophoneKey
          color="#FFEB3B"
          soundFile={require("./assets/note3.wav")}
          note="E"
        />
        <XylophoneKey
          color="#4CAF50"
          soundFile={require("./assets/note4.wav")}
          note="F"
        />
        <XylophoneKey
          color="#009688"
          soundFile={require("./assets/note5.wav")}
          note="G"
        />
        <XylophoneKey
          color="#2196F3"
          soundFile={require("./assets/note6.wav")}
          note="A"
        />
        <XylophoneKey
          color="#9C27B0"
          soundFile={require("./assets/note7.wav")}
          note="B"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  xylophoneContainer: {
    flex: 1,
    flexDirection: "column",
    // THÊM: Tạo khoảng cách xung quanh để các phím không chạm mép màn hình
    padding: 40,
  },
  key: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // SỬA: Tăng khoảng cách giữa các phím
    marginVertical: 5,
    // SỬA: Tăng borderRadius để làm tròn các góc như trong ảnh
    borderRadius: 30,
  },
  text: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
});
