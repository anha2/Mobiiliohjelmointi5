import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LaskinScreen from "./LaskinScreen";
import HistoriaScreen from "./HistoriaScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Laskin">
        <Stack.Screen name="Laskin" component={LaskinScreen} />
        <Stack.Screen name="Historia" component={HistoriaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
