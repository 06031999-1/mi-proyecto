import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
} from 'react-native';

export default function HomeScreen() {

  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');

  const saludar = () => {
    setMensaje(`Hola ${nombre}, bienvenido a React Native 🚀`);
  };

  return (

    <SafeAreaView style={styles.container}>

      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.logo}
      />

      <Text style={styles.titulo}>
        Fundamentos de React Native
      </Text>

      <TextInput
        placeholder="Escribe tu nombre"
        style={styles.input}
        onChangeText={setNombre}
      />

      <TouchableOpacity style={styles.boton} onPress={saludar}>
        <Text style={styles.textoBoton}>Saludar</Text>
      </TouchableOpacity>

      <Text style={styles.mensaje}>
        {mensaje}
      </Text>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    width: '100%',
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
  },

  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
  },

  mensaje: {
    marginTop: 20,
    fontSize: 18,
    color: 'green',
  }

});
