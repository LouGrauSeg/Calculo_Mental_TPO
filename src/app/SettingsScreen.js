import React, { useState } from 'react'
import { View, Text, Pressable, StyleSheet,TextInput, TouchableHighlight} from 'react-native'
import Slider from '@react-native-community/slider';
import { useRoute } from '@react-navigation/native';


export default function SettingsScreen({navigation}) {

  const route = useRoute();
  const {jugador,dificultad,colorDif,min,max,pred,valores} = route.params || {};

  const [selectedMode, setSelectedMode] = useState(null);
  const [text, setText] = useState('');
  const [tiempoCR,setTiempoCR]=useState('');

  const [responseTime, setResponseTime] = useState(pred);

  const gameModes = [
    'Clásico',
    'Verdadero/Falso',
    'Multiple Choice',
    'Contra Reloj'
  ]

  return (

  <View style={styles.container}>

    <Text style={styles.title}>
      Elige un modo de juego
    </Text>

    {/* GRILLA */}
    <View style={styles.grid}>

      {gameModes.map((mode, index) => {

        const isSelected = selectedMode === mode

        return (
          <Pressable
            key={index}
            style={[
              styles.card,
              isSelected && {backgroundColor: colorDif.fondo, shadowColor: '#00FF88', shadowOffset: {width: 1,height: 2},
              shadowOpacity: 0.9, shadowRadius: 15, elevation: 12}
            ]}
            onPress={() => setSelectedMode(mode)}
          >

            <Text
              style={[
                styles.cardText,
                isSelected && styles.selectedText
              ]}
            >
              {mode}
            </Text>

          </Pressable>
        )
      })}

    </View>

    {selectedMode==='Contra Reloj'? (

      <View style={{marginTop:20,marginBottom:44}}>

        <Text style={styles.configuraciones}>Tiempo de juego</Text>
        <Text style={{marginBottom:20}}>Ingrese el tiempo total (en segundos) que durará la partida.</Text>

        <TextInput
        style={styles.input}
        onChangeText={setTiempoCR}
        value={tiempoCR}
        placeholder="Ej: 20"
        marginBottom={20}
        justifyContent='center'
        keyboardType='numeric'
      />

      </View>
    ):(

    <View style={styles.settingsContainer}>

      <Text style={styles.configuraciones}>
        Cantidad de iteraciones
      </Text>

      <TextInput
        style={styles.input}
        onChangeText={setText}
        value={text}
        placeholder="Ej: 20..."
        marginBottom={20}
        justifyContent='center'
        keyboardType='numeric'
      />

      <Text style={styles.configuraciones}>
        Tiempo por ronda
      </Text>

      <Text style={styles.value}>
        {responseTime} segundos
      </Text>

      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={min}
        maximumValue={max}
        step={1}
        value={responseTime}
        onValueChange={(value) => {
          setResponseTime(value)
        }}
        minimumTrackTintColor={colorDif.fondo}
        maximumTrackTintColor="#555"
        thumbTintColor={colorDif.fondo}
      />

    </View>
    )}

  
    

    {/* BOTÓN INICIO */}
    <TouchableHighlight
      onPress={() => {
        if (!selectedMode){
          alert('Por favor elija un modo de juego.')
          
        }
        else if (selectedMode==='Contra Reloj') {
          let numero = parseInt(tiempoCR, 10);
          if (!tiempoCR || numero<=0){
            alert('Por favor ingrese un tiempo total de juego.')
          }
          else{
            navigation.navigate(selectedMode,{jugador,dificultad,colorDif,tiempo:tiempoCR,valores})
          }

        }
        else{
          if (text===''){
            navigation.navigate(selectedMode,{jugador,dificultad,colorDif,iteraciones: 20,tiempo:responseTime,valores})

          }else{
            navigation.navigate(selectedMode,{jugador,dificultad,colorDif,iteraciones: text,tiempo:responseTime,valores})

          }
          
          
        }
        }}
      style={{backgroundColor: colorDif.fondo, height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 50}}
    >
      <Text style={{color: colorDif.letras, fontSize: 20, fontWeight: 'bold'}}>
        Jugar
      </Text>
    </TouchableHighlight>

  </View>
)
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20
  },
  input: {
    height: 40,
    width:340,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
  },

playButtonText: {
  color: 'white',
  fontSize: 20,
  fontWeight: 'bold'
},
settingsContainer: {
  marginTop: 20
},

label: {
  fontSize: 18,
  marginBottom: 10
},

  value: {
    color: '#555',
    fontSize: 15,
    marginBottom: 5,
    textAlign: 'left'
  },

  title: {
    fontSize: 28,
    color: 'black',
    marginBottom: 20,
    marginTop: 15,
    fontWeight: 'bold',
    justifyContent:'center',
  },

  configuraciones:{
    fontSize: 20,
    color: 'black',
    marginBottom:5,
    marginTop:2,
    fontWeight:'bold',
  },

  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },

  card: {
  width: '48%',
  height: 90,
  backgroundColor: '#333',
  borderRadius: 10,
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 12
},
  cardText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold'
  },

  selectedText: {
    color: 'black'
  },

})