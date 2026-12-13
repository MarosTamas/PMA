import React, { useContext, useState } from "react";
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { Link } from "@react-navigation/native";

import { AuthContext } from "./AuthContext";
import { login } from "../util/auth";
import { prelozChybu } from "../util/chyby";

// Len na testovanie: true = e-mail a heslo sú vopred vyplnené,
// stačí kliknúť na „Prihlásiť sa“. Pred odovzdaním prepni na false.
const DEV_SKIP_LOGIN = true;
const TEST_EMAIL = "test@test.sk";
const TEST_HESLO = "test123";

export default function SignIn() {
  const { authenticate } = useContext(AuthContext);

  const [email, setEmail] = useState(DEV_SKIP_LOGIN ? TEST_EMAIL : "");
  const [heslo, setHeslo] = useState(DEV_SKIP_LOGIN ? TEST_HESLO : "");
  const [chyba, setChyba] = useState(null);
  const [nacitava, setNacitava] = useState(false);

  async function prihlas() {
    const cistyEmail = email.trim().toLowerCase();

    if (!cistyEmail || !heslo) {
      setChyba("Vyplň e-mail a heslo.");
      return;
    }

    setChyba(null);
    setNacitava(true);

    try {
      const data = await login(cistyEmail, heslo);
      authenticate(data); // žiadne navigate('Home') – Home sa ukáže sám
    } catch (e) {
      setChyba(prelozChybu(e.message));
      setNacitava(false);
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
        value={heslo}
        onChangeText={setHeslo}
        secureTextEntry
      />

      {chyba && <Text style={styles.error}>{chyba}</Text>}

      <Button
        title={nacitava ? "Prihlasujem…" : "Prihlásiť sa"}
        onPress={prihlas}
        disabled={nacitava}
      />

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
  error: {
    color: "red",
    textAlign: "center",
  },
});
