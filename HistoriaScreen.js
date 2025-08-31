import { useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";

export default function HistoriaScreen({ route }) {
  const { historia: alkuperainenHistoria } = route.params;

  const [historia, setHistoria] = useState(alkuperainenHistoria || []);

  const resetHistoria = () => {
    setHistoria([]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.resetButton} onPress={resetHistoria}>
        <Text style={styles.resetButtonText}>Tyhjennä</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Historia</Text>

      {historia.length === 0 ? (
        <Text>Historia on tyhjä.</Text>
      ) : (
        <FlatList
          data={historia.map((item, index) => ({ key: index.toString(), value: item }))}
          renderItem={({ item }) => <Text style={styles.item}>{item.value}</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  resetButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "red",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    zIndex: 10,
  },
  resetButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
  },
  item: {
    fontSize: 18,
    paddingVertical: 5,
  },
});
