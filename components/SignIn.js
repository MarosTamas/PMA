import React, { useContext, useState } from "react";
import { View, Text, Button, StyleSheet, TextInput, Alert } from "react-native";
import { Link } from "@react-navigation/native";
import { AuthContext } from "./AuthContext";

export default function SignIn() {
  const { signIn } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSignIn() {
    const error = signIn(email, password);

    if (error) {
      Alert.alert("Chyba pri prihlásení", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prihlásenie</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Heslo"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Prihlásiť sa" onPress={handleSignIn} />

      <Link screen="SignUp">Nemám účet? Zaregistrovať sa</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    padding: 25,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 35,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
});
