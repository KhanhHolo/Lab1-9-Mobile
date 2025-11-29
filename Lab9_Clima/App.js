import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
  Alert,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

// --- CẤU HÌNH API ---
const API_KEY = "b39ede2d92437388c37fa45c3ee6747c"; // <--- ĐỪNG QUÊN DÁN API KEY VÀO ĐÂY
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export default function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. HÀM CHỌN ICON DỰA TRÊN THỜI TIẾT (MỚI)
  const getWeatherIcon = (weatherMain) => {
    switch (weatherMain) {
      case "Clear":
        return <Ionicons name="sunny" size={140} color="#FFD700" />; // Nắng: Vàng
      case "Clouds":
        return <Ionicons name="cloud" size={140} color="#90CAF9" />; // Mây: Xanh nhạt
      case "Rain":
        return <Ionicons name="rainy" size={140} color="#4FC3F7" />; // Mưa: Xanh dương
      case "Drizzle":
        return <Ionicons name="water" size={140} color="#4FC3F7" />; // Mưa phùn
      case "Thunderstorm":
        return <Ionicons name="thunderstorm" size={140} color="#673AB7" />; // Bão: Tím
      case "Snow":
        return <Ionicons name="snow" size={140} color="#00BFFF" />; // Tuyết
      case "Mist":
      case "Haze":
      case "Fog":
        return (
          <MaterialCommunityIcons
            name="weather-fog"
            size={140}
            color="#B0BEC5"
          />
        ); // Sương mù: Xám
      default:
        return <Ionicons name="partly-sunny" size={140} color="#FFB74D" />;
    }
  };

  const fetchWeather = async (cityName) => {
    setLoading(true);
    Keyboard.dismiss();
    try {
      const response = await fetch(
        `${BASE_URL}?q=${cityName}&appid=${API_KEY}&units=metric&lang=vi`
      );
      const data = await response.json();

      if (response.ok) {
        setWeatherData(data);
      } else {
        Alert.alert("Lỗi", "Không tìm thấy thành phố này!");
      }
    } catch (error) {
      Alert.alert("Lỗi", "Vui lòng kiểm tra kết nối mạng.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Hanoi");
  }, []);

  const DetailCard = ({ icon, title, value }) => (
    <View style={styles.detailCard}>
      <FontAwesome5 name={icon} size={24} color="#3498db" />
      <View style={styles.detailTextContainer}>
        <Text style={styles.detailTitle}>{title}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />
      <View style={styles.contentContainer}>
        <Text style={styles.appTitle}>Weather App</Text>

        {/* Thanh tìm kiếm */}
        <View style={styles.searchContainer}>
          <View style={styles.inputWrapper}>
            <Ionicons
              name="search"
              size={20}
              color="#666"
              style={{ marginRight: 5 }}
            />
            <TextInput
              style={styles.input}
              placeholder="Nhập tên thành phố..."
              value={city}
              onChangeText={setCity}
            />
          </View>
          <TouchableOpacity
            style={styles.searchButton}
            onPress={() => fetchWeather(city)}
          >
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#3498db"
            style={{ marginTop: 50 }}
          />
        ) : weatherData ? (
          <View style={styles.weatherContainer}>
            {/* Địa điểm */}
            <View style={styles.locationContainer}>
              <Ionicons name="location-sharp" size={24} color="#3498db" />
              <Text style={styles.cityText}>
                {weatherData.name}, {weatherData.sys.country}
              </Text>
            </View>
            <Text style={styles.dateText}>{new Date().toDateString()}</Text>

            {/* 2. GỌI HÀM ICON TẠI ĐÂY (THAY THẾ ẢNH CŨ) */}
            <View style={styles.iconContainer}>
              {getWeatherIcon(weatherData.weather[0].main)}
            </View>

            <Text style={styles.weatherDescription}>
              {weatherData.weather[0].description}
            </Text>
            <Text style={styles.tempText}>
              {Math.round(weatherData.main.temp)}°C
            </Text>
            <Text style={styles.feelLikeText}>
              Cảm giác như {Math.round(weatherData.main.feels_like)}°C
            </Text>

            {/* Chi tiết */}
            <View style={styles.detailsGrid}>
              <DetailCard
                icon="tint"
                title="Độ ẩm"
                value={`${weatherData.main.humidity}%`}
              />
              <DetailCard
                icon="wind"
                title="Gió"
                value={`${weatherData.wind.speed} m/s`}
              />
              <DetailCard
                icon="temperature-low"
                title="Thấp nhất"
                value={`${Math.round(weatherData.main.temp_min)}°C`}
              />
              <DetailCard
                icon="temperature-high"
                title="Cao nhất"
                value={`${Math.round(weatherData.main.temp_max)}°C`}
              />
            </View>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  contentContainer: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  appTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 20,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 10,
    alignItems: "center",
    paddingHorizontal: 10,
    marginRight: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  input: {
    flex: 1,
    height: 50,
    color: "#333",
  },
  searchButton: {
    backgroundColor: "#3498db",
    borderRadius: 10,
    justifyContent: "center",
    paddingHorizontal: 20,
    elevation: 2,
  },
  searchButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  weatherContainer: {
    alignItems: "center",
    width: "100%",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  cityText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 5,
  },
  dateText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
  // Style cho vùng chứa icon
  iconContainer: {
    marginVertical: 10,
    // Hiệu ứng bóng nhẹ cho icon nổi lên
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  weatherDescription: {
    fontSize: 18,
    textTransform: "capitalize",
    color: "#555",
    marginBottom: 5,
    marginTop: 10,
  },
  tempText: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#333",
  },
  feelLikeText: {
    fontSize: 14,
    color: "#888",
    marginBottom: 30,
  },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
  detailCard: {
    backgroundColor: "#FFF",
    width: "48%",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  detailTextContainer: {
    marginLeft: 10,
  },
  detailTitle: {
    fontSize: 12,
    color: "#888",
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
});
