import React, { useState } from "react";
import { View, Image, TouchableOpacity, StyleSheet, Text } from "react-native";

// Mảng chứa ảnh dice
const diceImages = [
  require("./assets/dice1.png"),
  require("./assets/dice2.png"),
  require("./assets/dice3.png"),
  require("./assets/dice4.png"),
  require("./assets/dice5.png"),
  require("./assets/dice6.png"),
];

export default function App() {
  const [dice1, setDice1] = useState(0); // index từ 0–5
  const [dice2, setDice2] = useState(0);

  const rollSingleDice1 = () => {
    setDice1(Math.floor(Math.random() * 6));
  };

  const rollSingleDice2 = () => {
    setDice2(Math.floor(Math.random() * 6));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎲 Dice Roller 🎲</Text>

      <View style={styles.diceContainer}>
        <TouchableOpacity onPress={rollSingleDice1}>
          <Image source={diceImages[dice1]} style={styles.dice} />
        </TouchableOpacity>

        <TouchableOpacity onPress={rollSingleDice2}>
          <Image source={diceImages[dice2]} style={styles.dice} />
        </TouchableOpacity>
      </View>

      <Text style={styles.infoText}></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "black",
    marginBottom: 30,
  },
  diceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: 40,
  },
  dice: {
    width: 100,
    height: 100,
  },
  infoText: {
    color: "#fff",
    fontSize: 16,
  },
});
