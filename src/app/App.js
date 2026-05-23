import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import HomeScreen from './HomeScreen'
import SettingsScreen from './SettingsScreen'
import DifficultyScreen from './DifficultyScreen'
import MultipleChoice from './MultipleChoice'
import ModoClasico from './ModoClasico'
import VerdaderoFalso from './VerdaderoFalso'
import ContraReloj from './ContraReloj'
import ResultScreen from './ResultScreen'
import DestalleRondasScreen from './DetalleRondasScreen'
import ResultCRScreen from './ResultCRScreen'
import RecordScreen from './RecordScreen'

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
        name="Ajustes"
        component={SettingsScreen}
        />

        <Stack.Screen
        name="Dificultad"
        component={DifficultyScreen}
        />

        <Stack.Screen
        name="Multiple Choice"
        component={MultipleChoice}
        />

        <Stack.Screen
        name="Clásico"
        component={ModoClasico}
        />

        <Stack.Screen
        name="Verdadero/Falso"
        component={VerdaderoFalso}
        />

        <Stack.Screen
        name="Contra Reloj"
        component={ContraReloj}
        />

        <Stack.Screen
        name="Resultados"
        component={ResultScreen}
        />

        <Stack.Screen
        name="Rondas"
        component={DestalleRondasScreen}
        />

        <Stack.Screen
        name="Resultados_CR"
        component={ResultCRScreen}
        />

        <Stack.Screen
        name="Record"
        component={RecordScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  )
}
