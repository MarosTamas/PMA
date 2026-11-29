import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Profile({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Text>Toto je tvoj profil.</Text>

      <Button title="Späť na Home" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 25,
  },
  title: {
    fontSize: 35,
    fontWeight: "bold",
  },
});
