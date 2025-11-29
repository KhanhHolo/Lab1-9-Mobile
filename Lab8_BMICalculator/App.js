import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  // ĐÃ XÓA SafeAreaView ở đây
} from "react-native";

// THÊM DÒNG NÀY: Import SafeAreaView chuẩn từ thư viện mới
import { SafeAreaView } from "react-native-safe-area-context";

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Slider from "@react-native-community/slider";
import { FontAwesome5 } from "@expo/vector-icons";

// --- THEME COLORS ---
const kActiveCardColour = "#1D1E33";
const kInactiveCardColour = "#111328";
const kBottomContainerColour = "#EB1555";
const kLabelTextStyle = { fontSize: 18, color: "#8D8E98" };
const kNumberTextStyle = { fontSize: 50, fontWeight: "bold", color: "#FFFFFF" };

// --- LOGIC ---
const calculateBMI = (height, weight) => {
  const bmi = weight / Math.pow(height / 100, 2);
  return bmi.toFixed(1);
};

const getResult = (bmi) => {
  if (bmi >= 25) return "Overweight";
  if (bmi > 18.5) return "Normal";
  return "Underweight";
};

const getInterpretation = (bmi) => {
  if (bmi >= 25)
    return "Bạn có chỉ số cơ thể hơi cao. Hãy tập thể dục nhiều hơn!";
  if (bmi > 18.5) return "Bạn có chỉ số cơ thể bình thường. Làm tốt lắm!";
  return "Chỉ số của bạn hơi thấp. Bạn nên ăn nhiều hơn một chút.";
};

// --- COMPONENTS ---
const ReusableCard = ({ color, cardChild, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.card, { backgroundColor: color }]}
  >
    {cardChild}
  </TouchableOpacity>
);

const IconContent = ({ icon, label }) => (
  <View style={styles.iconContent}>
    <FontAwesome5 name={icon} size={80} color="#FFFFFF" />
    <Text style={[styles.label, { marginTop: 15 }]}>{label}</Text>
  </View>
);

const RoundIconButton = ({ icon, onPress }) => (
  <TouchableOpacity style={styles.roundButton} onPress={onPress}>
    <FontAwesome5 name={icon} size={20} color="white" />
  </TouchableOpacity>
);

const BottomButton = ({ onPress, title }) => (
  <TouchableOpacity onPress={onPress} style={styles.bottomButton}>
    <Text style={styles.bottomButtonText}>{title}</Text>
  </TouchableOpacity>
);

// --- SCREEN 1: INPUT ---
function InputScreen({ navigation }) {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState(180);
  const [weight, setWeight] = useState(60);
  const [age, setAge] = useState(20);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.row}>
        <ReusableCard
          onPress={() => setGender("male")}
          color={gender === "male" ? kActiveCardColour : kInactiveCardColour}
          cardChild={<IconContent icon="mars" label="MALE" />}
        />
        <ReusableCard
          onPress={() => setGender("female")}
          color={gender === "female" ? kActiveCardColour : kInactiveCardColour}
          cardChild={<IconContent icon="venus" label="FEMALE" />}
        />
      </View>

      <ReusableCard
        color={kActiveCardColour}
        cardChild={
          <View style={styles.centerContent}>
            <Text style={styles.label}>HEIGHT</Text>
            <View style={{ flexDirection: "row", alignItems: "baseline" }}>
              <Text style={kNumberTextStyle}>{height}</Text>
              <Text style={styles.label}>cm</Text>
            </View>
            <Slider
              style={{ width: 300, height: 40 }}
              minimumValue={120}
              maximumValue={220}
              step={1}
              value={height}
              onValueChange={(value) => setHeight(value)}
              minimumTrackTintColor="#FFFFFF"
              maximumTrackTintColor="#8D8E98"
              thumbTintColor="#EB1555"
            />
          </View>
        }
      />

      <View style={styles.row}>
        <ReusableCard
          color={kActiveCardColour}
          cardChild={
            <View style={styles.centerContent}>
              <Text style={styles.label}>WEIGHT</Text>
              <Text style={kNumberTextStyle}>{weight}</Text>
              <View style={styles.rowBtn}>
                <RoundIconButton
                  icon="minus"
                  onPress={() => setWeight(weight - 1)}
                />
                <RoundIconButton
                  icon="plus"
                  onPress={() => setWeight(weight + 1)}
                />
              </View>
            </View>
          }
        />
        <ReusableCard
          color={kActiveCardColour}
          cardChild={
            <View style={styles.centerContent}>
              <Text style={styles.label}>AGE</Text>
              <Text style={kNumberTextStyle}>{age}</Text>
              <View style={styles.rowBtn}>
                <RoundIconButton icon="minus" onPress={() => setAge(age - 1)} />
                <RoundIconButton icon="plus" onPress={() => setAge(age + 1)} />
              </View>
            </View>
          }
        />
      </View>

      <BottomButton
        title="CALCULATE"
        onPress={() => {
          const bmiResult = calculateBMI(height, weight);
          navigation.navigate("Results", {
            bmiResult: bmiResult,
            resultText: getResult(bmiResult),
            interpretation: getInterpretation(bmiResult),
          });
        }}
      />
    </SafeAreaView>
  );
}

// --- SCREEN 2: RESULTS ---
function ResultsScreen({ route, navigation }) {
  const { bmiResult, resultText, interpretation } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Your Result</Text>

      <View style={styles.resultCard}>
        <Text
          style={[
            styles.resultText,
            {
              color: resultText === "Normal" ? "#24D876" : "#E93F33",
            },
          ]}
        >
          {resultText.toUpperCase()}
        </Text>
        <Text style={styles.bmiText}>{bmiResult}</Text>
        <Text style={styles.interpretationText}>{interpretation}</Text>
      </View>

      <BottomButton title="RE-CALCULATE" onPress={() => navigation.goBack()} />
    </SafeAreaView>
  );
}

// --- NAVIGATION SETUP ---
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#0A0E21" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen name="BMI CALCULATOR" component={InputScreen} />
        <Stack.Screen name="Results" component={ResultsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0E21",
  },
  row: {
    flex: 1,
    flexDirection: "row",
  },
  card: {
    flex: 1,
    margin: 15,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 18,
    color: "#8D8E98",
  },
  rowBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 120,
    marginTop: 10,
  },
  roundButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#4C4F5E",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomButton: {
    backgroundColor: kBottomContainerColour,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    paddingBottom: 20,
  },
  bottomButtonText: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FFFFFF",
    paddingLeft: 20,
    marginTop: 10,
  },
  resultCard: {
    flex: 5,
    backgroundColor: kActiveCardColour,
    margin: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "space-evenly",
  },
  resultText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  bmiText: {
    fontSize: 100,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  interpretationText: {
    fontSize: 22,
    textAlign: "center",
    color: "#FFFFFF",
    paddingHorizontal: 10,
  },
});
