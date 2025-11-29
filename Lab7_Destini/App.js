import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  // ĐÃ XOÁ SafeAreaView ở đây
} from "react-native";

// THÊM DÒNG NÀY: Import SafeAreaView từ thư viện mới
import { SafeAreaView } from "react-native-safe-area-context";

// --- CẤU TRÚC DỮ LIỆU CÂU CHUYỆN (Giữ nguyên) ---
const storyData = [
  {
    storyIndex: 0,
    storyTitle:
      "Xe của bạn bị xẹp lốp giữa đêm khuya trên đường vắng. Một chiếc xe tải cũ kỹ dừng lại. Tài xế với khuôn mặt sẹo hỏi: 'Cần đi nhờ không?'",
    choice1: "Leo lên xe ngay. Tôi sợ ở một mình lắm!",
    choice2: "Hỏi dò: 'Anh có phải người xấu không đó?'",
    nextStory1: 2,
    nextStory2: 1,
  },
  {
    storyIndex: 1,
    storyTitle:
      "Gã tài xế cười khẩy: 'Người xấu ai lại nhận mình là xấu?'. Hắn nhìn chằm chằm vào bạn. Bạn cảm thấy ớn lạnh.",
    choice1: "Thôi cứ đi nhờ, ở lại đây còn nguy hiểm hơn.",
    choice2: "Từ chối và tự thay lốp xe một mình.",
    nextStory1: 2,
    nextStory2: 3,
  },
  {
    storyIndex: 2,
    storyTitle:
      "Bạn lên xe. Xe nồng nặc mùi thuốc lá. Gã tài xế đưa cho bạn một chai nước đã mở nắp: 'Uống đi cho đỡ khát'.",
    choice1: "Cảm ơn, cầm lấy và uống một hơi.",
    choice2: "Giả vờ uống nhưng lén đổ đi.",
    nextStory1: 5,
    nextStory2: 4,
  },
  {
    storyIndex: 3,
    storyTitle:
      "Bạn hì hục thay lốp xe. Bỗng nhiên, bạn nghe thấy tiếng bước chân xào xạc và tiếng sói hú từ bụi rậm phía sau.",
    choice1: "Bỏ của chạy lấy người, chạy thật nhanh vào rừng.",
    choice2: "Cố thủ trong xe và khóa chặt cửa lại.",
    nextStory1: 6,
    nextStory2: 7,
  },
  {
    storyIndex: 4,
    storyTitle:
      "Hắn rẽ tay lái vào một con đường đất gồ ghề thay vì đường chính. Hắn lẩm bẩm: 'Đường tắt ấy mà'. Bạn thấy một con dao gỉ sét ở hộc cửa.",
    choice1: "Cầm lấy con dao và đe dọa hắn dừng xe.",
    choice2: "Ngồi im cầu nguyện và chờ cơ hội.",
    nextStory1: 5,
    nextStory2: 7,
  },
  // --- ENDINGS ---
  {
    storyIndex: 5,
    storyTitle:
      "BAD ENDING: Mọi thứ tối sầm lại. Bạn đã đưa ra quyết định sai lầm và rơi vào bẫy của hắn!",
    choice1: "Chơi lại từ đầu",
    choice2: "",
    nextStory1: 0,
    nextStory2: 0,
  },
  {
    storyIndex: 6,
    storyTitle:
      "BAD ENDING: Bạn chạy lạc vào rừng sâu. Tiếng sói hú ngày càng gần hơn... Bạn không bao giờ được tìm thấy nữa.",
    choice1: "Chơi lại từ đầu",
    choice2: "",
    nextStory1: 0,
    nextStory2: 0,
  },
  {
    storyIndex: 7,
    storyTitle:
      "GOOD ENDING: Bạn đã sống sót! Cảnh sát tuần tra đi ngang qua và hỗ trợ bạn về nhà an toàn. Chúc mừng!",
    choice1: "Chơi lại từ đầu",
    choice2: "",
    nextStory1: 0,
    nextStory2: 0,
  },
];

export default function App() {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  const currentStory = storyData.find(
    (story) => story.storyIndex === currentStoryIndex
  );

  const handleChoice = (choiceNumber) => {
    let nextIndex;
    if (choiceNumber === 1) {
      nextIndex = currentStory.nextStory1;
    } else {
      nextIndex = currentStory.nextStory2;
    }
    setCurrentStoryIndex(nextIndex);
  };

  const isEnd = currentStory.choice2 === "";

  return (
    <ImageBackground
      source={require("./assets/background.jpg")}
      style={styles.backgroundImage}
    >
      {/* SafeAreaView bây giờ được lấy từ thư viện mới */}
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

        <View style={styles.storyContainer}>
          <Text style={styles.storyText}>{currentStory.storyTitle}</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#F44336" }]}
            onPress={() => handleChoice(1)}
          >
            <Text style={styles.buttonText}>
              {isEnd ? "Chơi lại từ đầu" : currentStory.choice1}
            </Text>
          </TouchableOpacity>

          {!isEnd && (
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#2196F3" }]}
              onPress={() => handleChoice(2)}
            >
              <Text style={styles.buttonText}>{currentStory.choice2}</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: "cover",
  },
  container: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  storyContainer: {
    flex: 5,
    justifyContent: "center",
  },
  storyText: {
    fontSize: 22,
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    lineHeight: 32,
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  buttonsContainer: {
    flex: 2,
    justifyContent: "flex-end",
  },
  button: {
    minHeight: 70,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderRadius: 35,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});
