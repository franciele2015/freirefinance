import { NavigationProp } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from "../../constants/colors";

export default function SplashScreen({ navigation }: { navigation: NavigationProp<any> }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('index');
    }, 3000); 

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/imagens/financeiro.png')} style={styles.logo} />
      <Text style={styles.text}>Bem-vindo!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  logo: { width: 120, height: 120, marginBottom: 20 },
  text: { color: colors.text, fontSize: 22, fontWeight: 'bold' },
});
