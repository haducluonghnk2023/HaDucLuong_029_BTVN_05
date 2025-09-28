import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

type BusinessCardProps = {
  avatarUrl: string;
  name: string;
  jobTitle: string;
  contactInfo: string;
};

const BusinessCard: React.FC<BusinessCardProps> = ({
  avatarUrl,
  name,
  jobTitle,
  contactInfo,
}) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: avatarUrl }} style={styles.avatar} />
      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.title}>{jobTitle}</Text>
        <Text style={styles.contact}>{contactInfo}</Text>
      </View>
    </View>
  );
};

export default BusinessCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: "center",
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 2,
  },
  title: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  contact: {
    fontSize: 14,
    color: "#007AFF",
  },
});
