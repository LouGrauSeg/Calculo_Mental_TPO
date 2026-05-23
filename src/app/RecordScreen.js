import { View, Text,StyleSheet,ScrollView,TouchableHighlight} from 'react-native'
import { useRoute } from '@react-navigation/native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';


export default function RecordScreen({navigation}) {

    const route=useRoute();
    const {jugador,dificultad,colorDif,modo} = route.params || {};
    const [record, setRecord] = useState(0)


    async function cargarRecord(){
  try {
    const datos =
      await AsyncStorage.getItem('puntajes')

    if (datos !== null){
      const puntajes = JSON.parse(datos)
      const mejorPuntaje =
        puntajes?.[jugador]?.[modo]?.[dificultad] || 0

      setRecord(mejorPuntaje)
    }

  } catch(error){

    console.log(error)
  }
}

useEffect(() => {cargarRecord()}, [])

  return (
    <View style={styles.container}>
        <View style={{alignItems:'center',marginTop:80}}>

            <Text style={styles.subTitle}>La mejor puntuación del jugador</Text>

            <Text style={styles.title}> - {jugador} - </Text>

            <Text style={styles.subTitle}>En el modo de juego:</Text>

            <Text style={styles.title}> - {modo} - </Text>

            <Text style={styles.subTitle} >Y en la dificultad:</Text>

            <Text style={{color:colorDif.fondo,fontSize:38,marginBottom:25}}> {dificultad} </Text>

            <Text style={styles.subTitle}>Es: </Text>

            <View style={{borderBottomColor:colorDif.fondo,borderTopColor:colorDif.fondo, borderLeftColor:'transparent', 
            borderRightColor:'transparent', width:200, borderWidth:1, marginBottom:20, alignItems:'center'}}>
                <Text style={styles.puntaje}>
             {record} pts.</Text>
            </View>
            
        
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
})