import { StyleSheet } from "react-native";
import { Colors } from "../../global/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    gap: 22,
    // padding: 20,
  },

  boxTop: {
    flex: 1,
    height: "100%",
    width: "100%",
    marginTop: 139,
    alignItems: "center",
    justifyContent: "center",
  },
  boxMid: {
    flex: 1,
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 22,
    gap: 22,
  },
  logoNome: {
    fontFamily: "MarcellusSCRegular",
    color: "#000000",
    fontSize: 36,
  },
  boxBottom: {
    flex: 1,

    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 330,
    height: 295,
    alignItems: "center",
    justifyContent: "center",
  },
  logoSlogan: {
    fontFamily: "MarcellusSCRegular",
    color: Colors.TEXT_LIGHT,
    fontSize: 24,
    height: 80,
    width: 294,
  },
  boxBottom: {
    flex: 1,
    height: "100%",
    width: "100%",
    // Garante que o conteúdo (botão) fique centralizado
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },

  // 👈 ADICIONE ESTES ESTILOS PARA O BOTÃO
  button: {
    backgroundColor: "#1F5656", // Cor de fundo sólida (mudar se for gradiente)
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 4,
    width: 290,
    height: 50,
    // É essencial ter padding ou height/width para o botão aparecer
    // minWidth: 200,
  },
  buttonText: {
    color: "#FFFFFF", // Use Colors.TEXT_LIGHT aqui
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  secondaryButton: {
    borderWidth: "1px",
    backgroundColor: "transparent",
    borderColor: "#ffffffff", // Cor de fundo sólida (mudar se for gradiente)
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 4,
    height: 30,
    justifyContent: "center",
    // É essencial ter padding ou height/width para o botão aparecer
    // minWidth: 200,
  },
  secondaryButtonText: {
    color: Colors.TEXT_LIGHT,
    fontSize: 14,
  },
});
