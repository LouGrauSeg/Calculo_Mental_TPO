import { View, Text,StyleSheet,ScrollView,TouchableHighlight} from 'react-native'
import { useRoute } from '@react-navigation/native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';

export default function ResultScreen({navigation}) {

    const route=useRoute();
    const {valores,tiempo,iteraciones,jugador,correctas,incorrectas,sinResponder,
        puntuacion,tiempoRondas,resultRondas,dificultad,colorDif,modo} = route.params || {};
        
    
    const [guardado, setGuardado] = useState(false)


  async function guardarPuntuacion(){
  try {
    // Obtener datos existentes
    const datosGuardados =
      await AsyncStorage.getItem('puntajes')
    let puntajes = {}

    // Si ya existen datos
    if (datosGuardados !== null){
      puntajes = JSON.parse(datosGuardados)
    }

    // Crear jugador si no existe
    if (!puntajes[jugador]){
      puntajes[jugador] = {}
    }

    // Crear modo si no existe
    if (!puntajes[jugador][modo]){
      puntajes[jugador][modo] = {}
    }

    // Obtener récord actual
    const recordActual =
      puntajes[jugador][modo][dificultad] || 0

    // Guardar sólo si supera récord
    if (puntuacion > recordActual){

      puntajes[jugador][modo][dificultad] =
        puntuacion
    }
    // Guardar nuevamente
    await AsyncStorage.setItem(
      'puntajes',
      JSON.stringify(puntajes)
    )
  } catch(error){
    console.log(error)
  }
}

useEffect(() => {if (!guardado){
  guardarPuntuacion()
  setGuardado(true)
  }
}, [])

  return (
    <View style={styles.container}>

      <View style={{alignItems:'flex-end',marginBottom:5}}>
      <TouchableHighlight 
         onPress={() => { navigation.navigate('Record',{jugador,dificultad,colorDif,modo})}
        }
        style={{height: 40, width:40, borderRadius:50,borderColor:colorDif.fondo,borderWidth:2, 
          justifyContent: 'center', alignItems: 'center', marginTop: 15}}>
        
        <Text style={{color: colorDif.letras, fontSize: 15}}> 👑 </Text> 
        </TouchableHighlight>

      </View>

        <View style={{alignItems:'center'}}>

            <Text style={styles.title}> - {modo} - </Text>

            <Text style={{color:colorDif.fondo,fontSize:38,marginBottom:25}}> {dificultad} </Text>

            <View style={{borderBottomColor:colorDif.fondo,borderTopColor:colorDif.fondo, borderLeftColor:'transparent', 
            borderRightColor:'transparent', width:200, borderWidth:1, marginBottom:20, alignItems:'center'}}>
                <Text style={styles.puntaje}>
             {puntuacion} pts.</Text>
            </View>
            
        
        </View>
        
        <Text style={styles.subTitle}> Estadísticas: </Text>
        
        <Text style={styles.stats}> Correctas: {correctas}</Text>
        
        <Text style={styles.stats}> Incorrectas: {incorrectas} </Text>

        <Text style={styles.stats}> Sin responder: {sinResponder} </Text>



        <View style={{alignItems:'center',marginTop:20}}>

            <View style={{borderTopColor:colorDif.fondo,borderBottomColor: 'transparent',borderLeftColor: 'transparent',
            borderRightColor:'transparent', borderWidth:1,marginBottom: 30,width:350, alignItems:'center'}}>


                <Text style={styles.subTitle}> - Rondas - </Text>

        <TouchableHighlight 
         onPress={() => { navigation.navigate('Rondas',{resultRondas,tiempoRondas})}
        }>
        <Text style={styles.link}> Ver detalle de rondas ➜ </Text> 
        </TouchableHighlight>


            </View>

    
        <TouchableHighlight 
         onPress={() => { navigation.navigate(modo,{jugador,dificultad,colorDif,iteraciones,tiempo,valores})}
        }
        style={{backgroundColor: colorDif.fondo, height: 55, width:200, borderRadius: 5, justifyContent: 'center',
          alignItems: 'center', marginTop: 15}}>
        <Text style={{color: colorDif.letras, fontSize: 20}}> Jugar de nuevo </Text> 
        </TouchableHighlight>


        <TouchableHighlight 
         onPress={() => {navigation.navigate('Dificultad',{jugador})}
        }
        style={{backgroundColor: colorDif.fondo, height: 55,width:200, borderRadius: 5, justifyContent: 'center',
          alignItems: 'center', marginTop: 15}}>
        <Text style={{color: colorDif.letras, fontSize: 20}}> Volver al menú </Text> 
        </TouchableHighlight>

        </View>
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    alignContent:'center',
    alignContent:'stretch',
    alignContent: 'space-between',
  },
  title: {
    fontSize: 35,
    color: 'black',
    fontWeight: 'bold',
    justifyContent:'center',
  },
  subTitle:{
    fontSize: 20,
    color: 'black',
    marginBottom: 5,
    marginTop: 10,
    fontWeight: 'bold',
    justifyContent:'center',
  },
  puntaje: {
    fontSize: 30,
    color: 'black',
    fontWeight:'bold',
    marginBottom: 10,
    marginTop: 10,
    justifyContent:'center',
  },
  stats:{
    fontSize: 15,
    color: 'black',
    marginBottom: 1,
    marginTop: 1,
    justifyContent:'center',
  },
  link: {
    fontSize: 20,
    color: '#1181f8',
    justifyContent:'center',
  },  
})