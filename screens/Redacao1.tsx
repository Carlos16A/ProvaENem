import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, Button } from 'react-native';

import Redacao2 from './Redacao2';
import Redacao3 from './Redacao3';

const Stack = createNativeStackNavigator();

function Tema1({ navigation }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Tema 1</Text>
      <Text style={{ margin: 20, textAlign: 'center' }}>
        Impactos da Inteligência Artificial na sociedade
      </Text>

      <Button title="Próximo" onPress={() => navigation.navigate('Tema2')} />
    </View>
  );
}

export default function Redacao1() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tema1" component={Tema1} />
      <Stack.Screen name="Tema2" component={Redacao2} />
      <Stack.Screen name="Tema3" component={Redacao3} />
    </Stack.Navigator>
  );
}