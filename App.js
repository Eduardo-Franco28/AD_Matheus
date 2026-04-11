import { View, StyleSheet } from "react-native";
import CartaoPerfil from "./components/CartaoPerfil";

export default function App() {
  return (
    <View style={styles.container}>
      <CartaoPerfil
        nome="Mateus Redivo"
        profissao="Professor"
        cidade="São Paulo"
        email="davidGoggins@gmail.com"
      ></CartaoPerfil>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backGroundColor: "rgb(206, 238, 248)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});
