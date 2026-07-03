import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import DicasScreen from './DicasScreens';
import Redacao1 from './Redacao1';
import ObservacoesScreen from './ObservacoesScreen';

const Tab = createBottomTabNavigator();

type Props = {
  route: any;
};

export default function HomeScreen({ route }: Props) {
  const { nome } = route.params;

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        children={() => <DicasScreen nome={nome} />}
      />
      <Tab.Screen name="Redação" component={Redacao1} />
      <Tab.Screen name="Observações" component={ObservacoesScreen} />
    </Tab.Navigator>
  );
}