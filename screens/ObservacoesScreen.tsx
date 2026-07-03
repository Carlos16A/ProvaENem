import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function ObservacoesScreen() {
  const [texto, setTexto] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Suas observações, comentários, etc.</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite aqui..."
        multiline
        value={texto}
        onChangeText={setTexto}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: 'blue',
    height: 200,
    padding: 10,
    textAlignVertical: 'top',
    borderRadius: 10,
  },
});