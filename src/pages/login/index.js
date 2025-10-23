import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";
import { styles } from "./styles";
import Logo from "../../assets/logoC.svg";
import { LinearGradient } from "expo-linear-gradient";
import { BACKGROUND_GRADIENT_PROPS } from "../../global/colors";

export default function Login() {
  return (
    <LinearGradient {...BACKGROUND_GRADIENT_PROPS} style={styles.container}>
      <View style={styles.boxTop}>
        <Image source={Logo} style={styles.logo} />
        <Text style={styles.logoNome}>Teste</Text>
      </View>
    </LinearGradient>
  );
}
