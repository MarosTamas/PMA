import React, { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation, Link } from "@react-navigation/native";
import { AuthContext } from "./AuthContext";

export default function SignIn() {
  const navigation = useNavigation();
  const { signIn } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <Button title="Prihlásiť sa" onPress={signIn} />

      <Link screen="SignUp">Nemám účet? Zaregistrovať sa</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 25,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 35,
    fontWeight: "bold",
  },
});
