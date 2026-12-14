import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

import { AuthContext } from "./AuthContext";

export default function Profile({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Môj profil</Text>

      <Text>Prihlásený ako {user?.email}</Text>

      <View style={styles.buttons}>
        <Button title="Späť na Home " onPress={() => navigation.goBack()} />

        <Button
          title="Otvoriť ďalší Profile "
          onPress={() => navigation.push("Profile")}
        />

        <Button title="Odhlásiť sa" color="red" onPress={logout} />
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
