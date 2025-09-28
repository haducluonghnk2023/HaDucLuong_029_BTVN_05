import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

type TodoItemProps = {
  task: string;
  onDelete: () => void;
};

export default function TodoItem({ task, onDelete }: TodoItemProps) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{task}</Text>
      <Button title="Xóa" onPress={onDelete} color="#ff4d4d" />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
});
