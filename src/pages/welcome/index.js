import React from "react";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import Logo from "../../assets/logoC.svg";
import { LinearGradient } from "expo-linear-gradient";
import { BACKGROUND_GRADIENT_PROPS } from "../../global/colors";

const MyButtonTest = ({ title, onPress, buttonStyle, textStyle }) => {
  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default function Welcome({ navigation }) {
  const botaoComecarPressionado = () => {
    navigation.navigate("Login");
  };

  return (
    <LinearGradient {...BACKGROUND_GRADIENT_PROPS} style={styles.container}>
      <View style={styles.boxTop}>
        <Image source={Logo} style={styles.logo} />
      </View>

      <View style={styles.boxMid}>
        <Text style={styles.logoNome}>Therapy room</Text>
        <Text style={styles.logoSlogan}>
          Autocuidado começa aqui A mudança começa agora
        </Text>
      </View>

      <View style={styles.boxBottom}>
        <MyButtonTest title="Começar" onPress={botaoComecarPressionado} />
        <MyButtonTest
          title="Sou profissional"
          onPress={() => console.log("Começar pressionado")}
          buttonStyle={styles.secondaryButton}
          textStyle={styles.secondaryButtonText}
        />
      </View>
    </LinearGradient>
  );
}
