import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image source={require("../assets/images/favicon.png")} />
      <Image
        source={{ uri: "https://reactnative.dev/img/tiny_logo.png/" }}
        style={styles.img2}
      />

      <Text
        style={{
          fontSize: 25,
          fontWeight: "bold",
          color: "#f05",
          marginBottom: 25,
        }}
      >
        Himal
      </Text>
      <Text style={styles.lastName}>Edirisinghe</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  img2: {
    width: 80,
    height: 80,
  },
  lastName: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#00f",
    marginBottom: 25,
  },
});
