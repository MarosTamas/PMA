import React, { useContext, useState } from "react";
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

export default function Home({ navigation }) {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const { signOut } = useContext(AuthContext);

  function handleInputText(text) {
    setTask(text);
  }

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
      <Text style={styles.title}>Moje úlohy</Text>

      <View style={styles.buttons}>
        <Button
          title="Profile"
          onPress={() => navigation.navigate("Profile")}
        />

        <Button title="Sign Out" color="red" onPress={signOut} />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          value={task}
          onChangeText={handleInputText}
          style={styles.input}
          placeholder="Zadaj ulohu ..."
        />

        <Button onPress={handleAddButton} title="ADD" />
      </View>

      <FlatList
        data={taskList}
        renderItem={({ item }) => (
          <ItemTask task={item} changeStyle={changeStyleDone} />
        )}
        keyExtractor={(item) => item.id}
      />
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
