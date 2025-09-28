import Excersice01 from "@/components/excersice/Excersice01";
import Excersice03 from "@/components/excersice/Excersice03";
import Excersice04 from "@/components/excersice/Excersice04";
import Excersice05 from "@/components/excersice/Excersice05";
import Excersice06 from "@/components/excersice/Excersice06";
import Excersice08 from "@/components/excersice/Excersice08";
import Excersice09 from "@/components/excersice/Excersice09";
import Excersice10 from "@/components/excersice/Excersice10";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  return (
    <SafeAreaView style={styles.container}>
      {/* <Excersice01 /> */}
      {/* <Excersice03 /> */}
      {/* <Excersice04 /> */}
      {/* <Excersice05 /> */}
      {/* <Excersice06 /> */}
      {/* <Excersice08 /> */}
      {/* <Excersice09 /> */}
      <Excersice10 />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
