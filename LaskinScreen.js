import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard, TouchableWithoutFeedback, Button } from "react-native";

export default function LaskinScreen({ navigation }) {
  const [eka, setEka] = useState("");
  const [toka, setToka] = useState("");
  const [vastaus, setVastaus] = useState(null);
  const [historia, setHistoria] = useState([]);

  const laskeSumma = () => {
    const tulos = Number(eka) + Number(toka);
    setVastaus(tulos);
    setHistoria([...historia, `${eka} + ${toka} = ${tulos}`]);
  };

  const laskeErotus = () => {
    const tulos = Number(eka) - Number(toka);
    setVastaus(tulos);
    setHistoria([...historia, `${eka} - ${toka} = ${tulos}`]);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.title}>{vastaus == null ? "Syötä kaksi arvoa" : `Vastaus: ${vastaus}`}</Text>

        <View style={styles.inputRow}>
          <TextInput keyboardType="numeric" onChangeText={setEka} value={eka} style={styles.input} />
          <TextInput keyboardType="numeric" onChangeText={setToka} value={toka} style={styles.input} />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={laskeSumma}>
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={laskeErotus}>
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 30 }}>
          <Button title="Näytä historia" onPress={() => navigation.navigate("Historia", { historia, setHistoria })} />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fac8eaff",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    marginTop: 100,
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  input: {
    borderWidth: 2,
    width: 100,
    padding: 10,
    marginHorizontal: 5,
    textAlign: "center",
    backgroundColor: "#fff",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#a615b3ff",
    padding: 12,
    borderRadius: 8,
    width: 80,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});
