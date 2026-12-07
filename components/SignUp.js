import React, { useContext, useState } from "react";
import { View, Text, Button, StyleSheet, TextInput, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "./AuthContext";

export default function SignUp() {
  const navigation = useNavigation();
  const { signUp } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSignUp() {
    const error = signUp(name, email, password);

    if (error) {
      Alert.alert("Chyba pri registrácii", error);
      return;
    }

    Alert.alert("Registrácia úspešná", "Teraz sa môžeš prihlásiť.", [
      {
        text: "Pokračovať",
        onPress: () => navigation.goBack(),
      },
    ]);
  }

  function onSignIn() {
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrácia</Text>

      <TextInput
        style={styles.input}
        placeholder="Meno"
        value={name}
        onChangeText={setName}
      />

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
        placeholder="Heslo (min. 6 znakov)"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Zaregistrovať sa" onPress={handleSignUp} />

      <Button title="Späť na prihlásenie" onPress={onSignIn} />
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
