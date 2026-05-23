import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, View, Button, TouchableHighlight,TextInput, Image} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';


const logo=require('../../assets/sin-fondo.png');


export default function HomeScreen({ navigation }) {
    const [opcionSeleccionada, setOpcionSeleccionada] = useState('');
    const [text, setText] = useState('');

    const [jugadores, setJugadores] = useState([])


    async function cargarJugadores(){
      try {
        const datos = await AsyncStorage.getItem('puntajes')
        if (datos !== null){
          const puntajes = JSON.parse(datos)

          // Obtener nombres
          const nombres = Object.keys(puntajes)
          setJugadores(nombres)
        }
      } catch(error){
        console.log(error)
      }
    }
    
    useEffect(() => { cargarJugadores()}, [])

    useEffect(() => { if (jugadores.length > 0){
      setOpcionSeleccionada(jugadores[0])}}, [jugadores])

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

        <Image
          source={logo} 
          style={styles.imagen}> 
        </Image>
       
      <Text style={styles.title}> ¡Bienvenido! </Text>

      <Text style={styles.subTitle}>¿Quién está jugando?</Text>

      <Picker style={styles.desplegable}
        selectedValue={opcionSeleccionada}
        onValueChange={(itemValue) => setOpcionSeleccionada(itemValue)}
      >
        {jugadores.map((jugador, index) => (
          <Picker.Item
          key={index}
          label={jugador}
          value={jugador}
          />
          ))}
      </Picker>
      

      <Text style={{fontSize:18,marginBottom:10}}>¿No has jugado con anterioridad?</Text>

      <TextInput
        style={styles.input}
        onChangeText={setText} // Updates state as user types
        value={text}            // Keeps the input in sync with state
        placeholder="Ingresa tu nombre..."
      />
      
      
      <TouchableHighlight 
      onPress={() => { 
        if (text===''){
          navigation.navigate('Dificultad',{
            jugador: opcionSeleccionada
          })
        } else{
          navigation.navigate('Dificultad',{
            jugador: text
          })
        }}
      }
      style={styles.playButton}>
        <Text style={styles.playButtonText}>Jugar</Text> 
      </TouchableHighlight>


      </View>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    alignItems: 'center'
  },
  title: {
    fontSize: 40,
    color: 'black',
    marginBottom: 5,
    fontWeight: 'bold',
    justifyContent:'center',
  },
  subTitle:{
    fontSize: 20,
    color: 'black',
    marginBottom: 5,
    justifyContent:'center',
  },
  desplegable: {
    width: 300,
    height: 90,
    borderColor: 'gray',
    borderWidth:1,
  },
  input: {
    height: 50,
    width:200,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom:40,
  },
 playButton: {
  backgroundColor: '#219ddb',
  height: 55,
  borderRadius: 12,
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 10,
  width:200,
  marginBottom:50,
},

playButtonText: {
  color: 'white',
  fontSize: 20,
  fontWeight: 'bold',
},

  imagen:{
    width: 200,
    height: 200,

  },
});
