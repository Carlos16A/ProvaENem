import React from 'react';
import { View, Text, Button } from 'react-native';

export default function Redacao2({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Tema 2</Text>
      <Text style={{ margin: 20, textAlign: 'center' }}>
        Inclusão digital no Brasil
      </Text>

      <Button title="Próximo" onPress={() => navigation.navigate('Tema3')} />
    </View>
  );
}