import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

import { AuthContext } from "./AuthContext";

export default function Profile({ navigation }) {
  const { signOut } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Môj profil</Text>

      <Text>Vitaj vo svojom profile!</Text>

      <View style={styles.buttons}>
        <Button
          title="Späť na Home (goBack)"
          onPress={() => navigation.goBack()}
        />

        <Button
          title="Otvoriť ďalší Profile (push)"
          onPress={() => navigation.push("Profile")}
        />

        <Button
          title="Návrat na Home (popTo)"
          onPress={() => navigation.popTo("Home")}
        />

        <Button
          title="Návrat na začiatok (popToTop)"
          onPress={() => navigation.popToTop()}
        />

        <Button title="Sign Out" color="red" onPress={signOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 25,
    padding: 20,
  },
  title: {
    fontSize: 35,
    fontWeight: "bold",
  },
  buttons: {
    width: "85%",
    gap: 15,
  },
});
