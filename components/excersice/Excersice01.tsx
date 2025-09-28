import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import BusinessCard from "./BusinessCard";

export default function Excersice01() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <BusinessCard
        avatarUrl="https://i.pravatar.cc/150?img=1"
        name="Nguyễn Văn A"
        jobTitle="Lập trình viên React Native"
        contactInfo="nguyenvana@example.com"
      />

      <BusinessCard
        avatarUrl="https://i.pravatar.cc/150?img=2"
        name="Trần Thị B"
        jobTitle="UI/UX Designer"
        contactInfo="0123 456 789"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    backgroundColor: "#f6f6f6",
    alignItems: "center",
  },
});
