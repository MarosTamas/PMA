import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from "react-native";

import ItemTask from "./ItemTask";
import { AuthContext } from "./AuthContext";
import { nacitajProfil } from "../util/database";

export default function Home({ navigation }) {
  const { user, logout } = useContext(AuthContext);
  const [profil, setProfil] = useState(null);

  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  // profil z databázy načítame raz, keď sa Home zobrazí
  useEffect(() => {
    if (!user) return;
    nacitajProfil(user.uid, user.token).then(setProfil).catch(logout);
  }, [user]);

  function handleAddButton() {
    const title = task.trim();
    if (!title) return;

    const id = "id" + Math.random().toString(16).slice(2);

    setTaskList((currentTasks) => [
      ...currentTasks,
      { title, done: false, id },
    ]);

    setTask("");
  }

  function changeStyleDone(id) {
    setTaskList((currentTasks) =>
      currentTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ahoj, {profil?.meno ?? "…"}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nová úloha"
          value={task}
          onChangeText={setTask}
        />
        <Button title="Pridať" onPress={handleAddButton} />
      </View>

      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemTask task={item} changeStyle={changeStyleDone} />
        )}
      />

      <View style={styles.buttons}>
        <Button
          title="Profile"
          onPress={() => navigation.navigate("Profile")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#adadad",
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    margin: 15,
  },
  email: {
    textAlign: "center",
    color: "#333",
    marginBottom: 10,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
    margin: 10,
  },
  input: {
    borderWidth: 2,
    borderColor: "#ff0505",
    borderRadius: 8,
    width: "75%",
    height: 45,
    padding: 8,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    margin: 10,
  },
});
