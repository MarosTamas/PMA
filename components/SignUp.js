import React, { useContext, useState } from "react";
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { AuthContext } from "./AuthContext";
import { createUser } from "../util/auth";
import { ulozProfil } from "../util/database";
import { prelozChybu } from "../util/chyby";

export default function SignUp() {
  const navigation = useNavigation();
  const { authenticate } = useContext(AuthContext);

  const [meno, setMeno] = useState("");
  const [email, setEmail] = useState("");
  const [heslo, setHeslo] = useState("");
  const [chyba, setChyba] = useState(null);
  const [nacitava, setNacitava] = useState(false);

  async function registruj() {
    // 1 · očisti a over – zlé údaje na server vôbec nepošleme
    const cistyEmail = email.trim().toLowerCase();

    if (!cistyEmail.includes("@") || heslo.length < 6) {
      setChyba("Zadaj platný e-mail a heslo aspoň 6 znakov.");
      return;
    }

    setChyba(null);
    setNacitava(true);

    try {
      // 2 · registrácia – POST na Firebase Auth vráti idToken a localId
      const data = await createUser(cistyEmail, heslo);

      // 3 · profil – PUT do users/localId (heslo do databázy NIKDY)
      await ulozProfil(data.localId, data.idToken, {
        meno: meno.trim(),
        email: cistyEmail,
        vytvorene: new Date().toISOString(),
      });

      // 4 · prihlásený – navigácia sama prepne na Home
      authenticate(data);
    } catch (e) {
      setChyba(prelozChybu(e.message));
      setNacitava(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrácia</Text>

      <TextInput
        style={styles.input}
        placeholder="Meno"
        value={meno}
        onChangeText={setMeno}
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
        value={heslo}
        onChangeText={setHeslo}
        secureTextEntry
      />

      {chyba && <Text style={styles.error}>{chyba}</Text>}

      <Button
        title={nacitava ? "Vytváram účet…" : "Zaregistrovať sa"}
        onPress={registruj}
        disabled={nacitava}
      />

      <Button title="Späť na prihlásenie" onPress={() => navigation.goBack()} />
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
  error: {
    color: "red",
    textAlign: "center",
  },
});
