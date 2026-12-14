import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ItemTask({ task, changeStyle }) {
  return (
    <Pressable
      style={[styles.itemContainer, task.done && styles.completedContainer]}
      onPress={() => changeStyle(task.id)}
    >
      <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
        {task.done && <Text style={styles.checkmark}>✓</Text>}
      </View>

      <Text style={[styles.taskText, task.done && styles.completedText]}>
        {task.title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },
  completedContainer: {
    backgroundColor: "#F0F7F2",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#64748B",
    borderRadius: 7,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  checkmark: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  taskText: {
    flex: 1,
    color: "#1E293B",
    fontSize: 16,
    fontWeight: "500",
  },
  completedText: {
    color: "#94A3B8",
    textDecorationLine: "line-through",
  },
});
