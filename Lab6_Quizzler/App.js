import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Alert,
  Platform,
} from "react-native";
// SỬA LỖI WARNING: Import SafeAreaView từ thư viện mới
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons";

// 1. Dữ liệu câu hỏi (Đã nhân đôi số lượng)
const quizData = [
  { question: "Việt Nam có đường biên giới với Campuchia.", answer: true },
  { question: "Hà Nội là thủ đô của Việt Nam.", answer: true },
  { question: "Con cá voi là một loài cá.", answer: false }, // Sai, là động vật có vú
  { question: "React Native chỉ dùng để lập trình cho iPhone.", answer: false }, // Sai, cả Android
  { question: "Mặt trời mọc ở hướng Đông.", answer: true },
  { question: "1 + 1 = 3.", answer: false },
  { question: "Sông Mê Kông chảy ra biển Đông qua 9 cửa.", answer: true },
  { question: "Đỉnh Everest nằm ở Việt Nam.", answer: false }, // Sai, Nepal/China
  {
    question: "Nước sôi ở 100 độ C (trong điều kiện tiêu chuẩn).",
    answer: true,
  },
  { question: "Chim cánh cụt có thể bay.", answer: false },
  { question: "Google được thành lập vào thế kỷ 19.", answer: false }, // Sai, 1998 (TK 20)
  { question: "Ánh sáng đi nhanh hơn âm thanh.", answer: true }, // Thấy chớp trước khi nghe sấm
  { question: "Con nhện có 6 chân.", answer: false }, // Sai, 8 chân
];

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scoreIcons, setScoreIcons] = useState([]);

  const checkAnswer = (userSelectedAnswer) => {
    const correctAnswer = quizData[currentQuestionIndex].answer;

    if (userSelectedAnswer === correctAnswer) {
      setScoreIcons([
        ...scoreIcons,
        <AntDesign
          key={scoreIcons.length}
          name="check"
          size={24}
          color="#4CAF50"
        />,
      ]);
    } else {
      setScoreIcons([
        ...scoreIcons,
        <AntDesign
          key={scoreIcons.length}
          name="close"
          size={24}
          color="#F44336"
        />,
      ]);
    }

    const nextQuestion = currentQuestionIndex + 1;

    if (nextQuestion < quizData.length) {
      setCurrentQuestionIndex(nextQuestion);
    } else {
      Alert.alert("Hoàn thành!", "Bạn đã trả lời hết bộ câu hỏi.", [
        { text: "Chơi lại", onPress: resetQuiz },
      ]);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScoreIcons([]);
  };

  return (
    // Sử dụng SafeAreaView từ thư viện mới
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>
          {quizData[currentQuestionIndex].question}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#4CAF50" }]}
          onPress={() => checkAnswer(true)}
        >
          <Text style={styles.buttonText}>Đúng</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#F44336" }]}
          onPress={() => checkAnswer(false)}
        >
          <Text style={styles.buttonText}>Sai</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.scoreContainer}>{scoreIcons}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#333",
    // Nếu dùng thư viện safe-area-context thì đôi khi không cần padding thủ công này nữa,
    // nhưng giữ lại để an toàn trên Android cũ
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  questionContainer: {
    flex: 5,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  questionText: {
    color: "white",
    fontSize: 25,
    textAlign: "center",
  },
  buttonContainer: {
    flex: 2,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  button: {
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderRadius: 35,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  scoreContainer: {
    flexDirection: "row",
    height: 60,
    paddingHorizontal: 10,
    alignItems: "center",
    flexWrap: "wrap",
  },
});
