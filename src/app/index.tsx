// import { Link } from "expo-router";
import { Image } from "expo-image"
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container} className="bg-blue-300" >
      <Text className="text-red-500 text-3xl">Dexter Sigue </Text>
      <Image 
      source={require("../../assets/images/icon.png")} 
      style={{ width: 100, height: 100, borderRadius: 20}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
