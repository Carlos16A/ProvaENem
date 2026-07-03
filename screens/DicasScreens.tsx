import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  nome: string;
};

export default function DicasScreen({ nome }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Seja Bem-vindo, {nome}</Text>

      <Text style={styles.texto}>Dicas para o ENEM:</Text>
      <Text style={styles.item}>• Treine redação toda semana</Text>
      <Text style={styles.item}>• Faça provas antigas</Text>
      <Text style={styles.item}>• Estude atualidades</Text>
      <Text style={styles.item}>• Controle o tempo da prova</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  texto: {
    fontSize: 23,
    marginBottom: 15,
  },
  item: {
    fontSize: 16,
    marginBottom: 5,
  },
});