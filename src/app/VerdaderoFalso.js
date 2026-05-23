import { View, Text,StyleSheet,TextInput,Button,ToastAndroid,TouchableHighlight} from 'react-native';
import { useRoute } from '@react-navigation/native';
import React, { useState,useEffect } from 'react';


export default function VerdaderoFalso({navigation}) {

  const route = useRoute();
  const {jugador,dificultad,colorDif,iteraciones,tiempo,valores} = route.params || {};
  
  const [resultado,setResultado]=useState(0);
  const [resulMostrado, setResulMostrado]=useState(0);

  const [ecuacion,setEcuacion]=useState('');
  const [ronda,setRonda] =useState(1);
  const [tiempoRestante, setTiempoRestante] = useState(tiempo)

  const [correctas,setCorrectas]=useState(0)
  const [incorrectas,setIncorrectas]=useState(0)
  const [sinResponder, setSinResponder]=useState(0)

  const [puntuacion,setPuntuacion]=useState(0)

  const [tiempoRondas, setTiempoRondas]=useState([])
  const [resultRondas, setResultRondas]=useState([])

  const [rondaTerminada, setRondaTerminada] = useState(false)


  useEffect(() => { nuevaRonda()}, [ronda])

  useEffect(() => {
  if (tiempoRestante <= 0){
    manejarTiempoAgotado()
    return
  }
  const intervalo = setTimeout(() => {
    setTiempoRestante(prev => prev - 1)
  }, 1000)
  return () => clearTimeout(intervalo)
}, [tiempoRestante])

  //*************************************************************************************************************** */

  function operacion(indice){ //Genera operaciones matematicas al azar
  
  let aux1 = Math.floor(Math.random() * valores)
  let aux2 = Math.floor(Math.random() * valores) + 1
  
  let resultadoReal = 0
  let textoOperacion = ''

  // RESULTADO REAL
  if (indice === 0){
    resultadoReal = aux1 * aux2
    textoOperacion = `${aux1} * ${aux2}`
  }
  else if (indice === 1){
    while(!Number.isInteger(aux1 / aux2)){ //prefiero asegurarme que las divisiones siempre dan numeros enteros
      aux1 = Math.floor(Math.random() * valores)
      aux2 = Math.floor(Math.random() * valores) + 1
    }
    resultadoReal = aux1 / aux2
    textoOperacion = `${aux1} / ${aux2}`
  }
  else if (indice === 2){
    if(aux1 > aux2){
      resultadoReal = aux1 - aux2
      textoOperacion = `${aux1} - ${aux2}`
    } else {
      resultadoReal = aux2 - aux1
      textoOperacion = `${aux2} - ${aux1}`
    }
  } else {
    resultadoReal = aux1 + aux2
    textoOperacion = `${aux1} + ${aux2}`
  }
  // GENERAR RESULTADO MOSTRADO
  let resultadoFake
  const mostrarCorrecto = Math.random() < 0.5 //hay un 50/50 de probabilidad de mostrar un resultado correcto

  if (mostrarCorrecto){
    resultadoFake = resultadoReal
  } else {
    let min = Math.max(0, resultadoReal - 10)
    let max = resultadoReal + 10
    resultadoFake =
      Math.floor(Math.random() * (max - min + 1)) + min
    while(resultadoFake === resultadoReal){
      resultadoFake =
        Math.floor(Math.random() * (max - min + 1)) + min
    }
  }

  //actualizar estados
  setResultado(resultadoReal)
  setResulMostrado(resultadoFake)
  setEcuacion(`${textoOperacion} = ${resultadoFake}`)
}  

  //*************************************************************************************************************** */

  function nuevaRonda(){
    setRondaTerminada(false)
    const indice= Math.floor(Math.random() * 4)
    operacion(indice)
    setTiempoRestante(tiempo)
  }

  //*************************************************************************************************************** */

  function verificarRespuesta(respuesta){
    const tiempoUsado= tiempo-tiempoRestante
    
    if ((respuesta === 'verdadero' && resultado===resulMostrado) || (respuesta==='falso' && resultado!==resulMostrado)) {
      setCorrectas(prev=>prev+1)
      setResultRondas(prev=>[...prev,'Correcto'])
      setTiempoRondas(prev => [...prev,tiempoUsado])
      calcularPuntaje(tiempoUsado,'correcta')
    
    } else {
      setIncorrectas(prev => prev+1)
      setResultRondas(prev=>[...prev,'Incorrecto'])
      setTiempoRondas(prev => [...prev,tiempoUsado])
      calcularPuntaje(tiempoUsado,'incorrecta')

      ToastAndroid.show('Incorrecto.',ToastAndroid.SHORT)
    }
    // ¿quedan rondas?
    if (ronda < iteraciones){
      setRonda(prev => prev + 1)
      nuevaRonda()
    } else {
      navigation.navigate('Resultados',{valores,tiempo,iteraciones,jugador,correctas,incorrectas,sinResponder,puntuacion,tiempoRondas,
        resultRondas, dificultad,colorDif,modo: 'Verdadero/Falso'})
    }
  }

  //*************************************************************************************************************** */

  function calcularPuntaje(tiempoUsado,respuesta){
    if (respuesta==='correcta'){
      const rapidez=Math.floor(tiempo*0.75)
      if (tiempoUsado<rapidez){
        setPuntuacion(prev=>prev+100)
      }
      else{
        setPuntuacion(prev=>prev+70)
      }
    }else if (respuesta==='incorrecta'){
      if (puntuacion-30<0){
        setPuntuacion(0)
      }else{
        setPuntuacion(prev=>prev-30)
      }
    }else{
      if (puntuacion-50<0){
        setPuntuacion(0)
      }else{
        setPuntuacion(prev=>prev-50)
      }
    }
  }



  //*************************************************************************************************************** */
  

  function manejarTiempoAgotado(){
    if (rondaTerminada) return

    setRondaTerminada(true)
    setSinResponder(prev => prev+1)
    setResultRondas(prev=>[...prev,'Tiempo agotado'])
    setTiempoRondas(prev => [...prev,tiempo])
    calcularPuntaje(tiempo,'tiempoAgotado')
    
    if (ronda < iteraciones){
      setRonda(prev => prev + 1)
    } else {
      navigation.navigate('Resultados',{valores,tiempo,iteraciones,jugador,correctas,incorrectas,sinResponder,puntuacion,tiempoRondas,
        resultRondas,dificultad,colorDif,modo: 'Verdadero/Falso'})
    }
  }

  //*************************************************************************************************************** */

  return (
    
    <View style={styles.container}>

      <Text style={styles.rondaAct}>
        Ronda: {ronda}/{iteraciones}</Text>

      <Text style={styles.tiempoRest}>
        Tiempo restante: {tiempoRestante}
        </Text>
      
      <View style={{alignItems:'center'}}>
      <Text style={styles.title}>
        ¿El resultado de la siguiente ecuación es verdadero o falso?</Text>

       <View style={{marginBottom:100, borderWidth:3,borderColor: colorDif.fondo}}>
        <Text style={styles.consigna}>
          {ecuacion}
        </Text>
       </View>


       <TouchableHighlight 
          onPress={() => { verificarRespuesta('verdadero')}}
          style={{backgroundColor: "#3f8734", height: 55, width:200, borderRadius: 5, justifyContent: 'center',
            alignItems: 'center', marginTop: 15}}>
          <Text style={{color: 'white', fontSize: 20}}> Verdadero </Text> 
          </TouchableHighlight>


          <TouchableHighlight  
          onPress={() => {verificarRespuesta('falso')}}
          style={{backgroundColor: "#ad2929", height: 55, width:200, borderRadius: 5, justifyContent: 'center',
            alignItems: 'center', marginTop: 15}}>
          <Text style={{color: 'white', fontSize: 20}}> Falso </Text> 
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
  rondaAct:{
    textAlign:'right',
    fontSize:20,
    marginTop:5,
    marginBottom:15,
  },
  tiempoRest:{
    fontSize:23,
    marginBottom:15,

  },
  title: {
    fontSize: 28,
    color: 'black',
    marginBottom: 50,
    marginTop: 15,
    fontWeight: 'bold',
    justifyContent:'center',
    textAlign:'center',
  },
  consigna: {
    fontSize:29,
    justifyContent:'center',
    textAlign: 'center',
    marginBottom:20,
    marginTop:20,
    marginEnd:40,
    marginStart:40,
  },
  input: {
    height: 60,
    width:200,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignContent: 'center',
    marginBottom:20,
  },
 
 }) 