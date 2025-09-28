import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Excersice08() {
  const [display, setDisplay] = useState(""); // chuỗi hiển thị
  const [result, setResult] = useState<string | null>(null); // kết quả

  const handlePress = (value: string) => {
    setDisplay(display + value);
  };

  const handleClear = () => {
    setDisplay("");
    setResult(null);
  };

  const handleEqual = () => {
    try {
      // eslint-disable-next-line no-eval
      const evalResult = eval(display); // chỉ demo
      setResult(evalResult.toString());
    } catch (error) {
      setResult("Error");
    }
  };

  const renderButton = (label: string, onPress: () => void, style?: object) => (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Màn hình hiển thị */}
      <View style={styles.display}>
        <Text style={styles.displayText}>{display || "0"}</Text>
        {result !== null && <Text style={styles.resultText}>= {result}</Text>}
      </View>

      {/* Hàng nút */}
      <View style={styles.row}>
        {renderButton("7", () => handlePress("7"))}
        {renderButton("8", () => handlePress("8"))}
        {renderButton("9", () => handlePress("9"))}
        {renderButton("/", () => handlePress("/"), styles.operator)}
      </View>
      <View style={styles.row}>
        {renderButton("4", () => handlePress("4"))}
        {renderButton("5", () => handlePress("5"))}
        {renderButton("6", () => handlePress("6"))}
        {renderButton("*", () => handlePress("*"), styles.operator)}
      </View>
      <View style={styles.row}>
        {renderButton("1", () => handlePress("1"))}
        {renderButton("2", () => handlePress("2"))}
        {renderButton("3", () => handlePress("3"))}
        {renderButton("-", () => handlePress("-"), styles.operator)}
      </View>
      <View style={styles.row}>
        {renderButton("0", () => handlePress("0"))}
        {renderButton("C", handleClear, styles.clear)}
        {renderButton("=", handleEqual, styles.equal)}
        {renderButton("+", () => handlePress("+"), styles.operator)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  display: {
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    alignItems: "flex-end",
  },
  displayText: {
    fontSize: 28,
    fontWeight: "bold",
  },
  resultText: {
    fontSize: 22,
    color: "green",
    marginTop: 5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: "#ddd",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  operator: {
    backgroundColor: "#ffcc80",
  },
  equal: {
    backgroundColor: "#80deea",
  },
  clear: {
    backgroundColor: "#ef9a9a",
  },
});
