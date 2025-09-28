import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Excersice09() {
  const [light, setLight] = useState<"red" | "yellow" | "green">("green");

  const handleNextLight = () => {
    if (light === "green") setLight("yellow");
    else if (light === "yellow") setLight("red");
    else setLight("green");
  };

  const renderLight = (color: string, active: boolean) => (
    <View
      style={[
        styles.light,
        { backgroundColor: color, opacity: active ? 1 : 0.3 },
      ]}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.trafficLight}>
        {renderLight("red", light === "red")}
        {renderLight("yellow", light === "yellow")}
        {renderLight("green", light === "green")}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNextLight}>
        <Text style={styles.buttonText}>Chuyển Đèn</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  trafficLight: {
    width: 100,
    height: 260,
    backgroundColor: "#333",
    borderRadius: 20,
    padding: 15,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  light: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  button: {
    backgroundColor: "#2196f3",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
});
