import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Excersice10() {
  const [red, setRed] = useState(100);
  const [green, setGreen] = useState(150);
  const [blue, setBlue] = useState(200);

  const changeColor = (color: "red" | "green" | "blue", amount: number) => {
    if (color === "red") {
      setRed((prev) => Math.min(255, Math.max(0, prev + amount)));
    } else if (color === "green") {
      setGreen((prev) => Math.min(255, Math.max(0, prev + amount)));
    } else if (color === "blue") {
      setBlue((prev) => Math.min(255, Math.max(0, prev + amount)));
    }
  };

  return (
    <View style={styles.container}>
      {/* View xem trước màu */}
      <View
        style={[
          styles.preview,
          { backgroundColor: `rgb(${red}, ${green}, ${blue})` },
        ]}
      />

      {/* Điều chỉnh Red */}
      <View style={styles.row}>
        <Text style={styles.label}>Red: {red}</Text>
        <Button title="+" onPress={() => changeColor("red", 10)} />
        <Button title="-" onPress={() => changeColor("red", -10)} />
      </View>

      {/* Điều chỉnh Green */}
      <View style={styles.row}>
        <Text style={styles.label}>Green: {green}</Text>
        <Button title="+" onPress={() => changeColor("green", 10)} />
        <Button title="-" onPress={() => changeColor("green", -10)} />
      </View>

      {/* Điều chỉnh Blue */}
      <View style={styles.row}>
        <Text style={styles.label}>Blue: {blue}</Text>
        <Button title="+" onPress={() => changeColor("blue", 10)} />
        <Button title="-" onPress={() => changeColor("blue", -10)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  preview: {
    height: 200,
    borderRadius: 12,
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    justifyContent: "space-around",
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    width: 100,
  },
});
