import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import * as SplashScreen from "expo-splash-screen"; // Importa o SplashScreen
import { useFonts } from "expo-font"; // Importa o useFonts
import { useCallback } from "react"; // Importa o useCallback
import Login from "./src/pages/login";
import Welcome from "./src/pages/welcome";

// 1. Mantenha a tela de splash visível
SplashScreen.preventAutoHideAsync();

export default function App() {
  // 2. Carrega as fontes e recebe o status [loaded, error]
  const [fontsLoaded] = useFonts({
    // NOME_QUE_VOCE_VAI_USAR_NO_CSS: require('./caminho/para/o/arquivo.ttf')
    MarcellusSCRegular: require("./src/assets/fonts/MarcellusSC-Regular.ttf"),
    // Adicione todas as suas fontes aqui
  });

  // 3. Função para esconder a tela de splash quando as fontes carregarem
  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  // 4. Mostra uma tela de carregamento (ou null) enquanto as fontes não carregam
  if (!fontsLoaded) {
    // Você pode retornar null ou um componente de loading
    return null;
  }

  // 5. Renderiza a aplicação somente após o carregamento das fontes
  return (
    // IMPORTANTE: Adiciona a propriedade onLayout para disparar a função
    <View style={styles.container} onLayout={onLayoutRootView}>
      <Welcome />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
