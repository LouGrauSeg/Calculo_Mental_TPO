import { View, Text,StyleSheet,TextInput,Button,ToastAndroid,TouchableHighlight} from 'react-native';
import { useRoute } from '@react-navigation/native';
import React, { useState,useEffect } from 'react';


export default function ContraReloj({navigation}) {

  const route = useRoute();
  const {jugador,dificultad,colorDif,tiempo,valores} = route.params || {};
  
  const [resultado,setResultado]=useState(0);
  const [ecuacion,setEcuacion]=useState('');
  const [respuesta, setRespuesta] = useState('');

  const [tiempoRestante, setTiempoRestante] = useState(tiempo)
  
  const [correctas,setCorrectas]=useState(0)
  const [incorrectas,setIncorrectas]=useState(0)
  const [sinResponder, setSinResponder]=useState(0)
  const [ronda,setRonda] =useState(1);


  const [tiempoRondas, setTiempoRondas]=useState([])
  const [resultRondas, setResultRondas]=useState([])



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
    //indice es un valor aleatorio del 0 al 4
    let aux1=Math.floor(Math.random()*valores)
    let aux2=Math.floor(Math.random()*valores)+ 1
    if (indice===0){
      setResultado(aux1*aux2)
      setEcuacion(`${aux1} * ${aux2} = ?`)
    }
    else if (indice==1){ //prefiero asegurarme que las divisiones siempre dan numeros enteros
      while(!Number.isInteger(aux1/aux2)){
        aux1=Math.floor(Math.random()*valores)
        aux2=Math.floor(Math.random()*valores)+ 1
      }
      setResultado(aux1/aux2)
      setEcuacion(`${aux1} / ${aux2} = ?`)

    }
    else if (indice==2){
      if(aux1>aux2){
        setResultado(aux1-aux2)
        setEcuacion(`${aux1} - ${aux2} = ?`)
      }else{
        setResultado(aux2-aux1)
        setEcuacion(`${aux2} - ${aux1} = ?`)
      }
    }else{
      setResultado(aux1+aux2)
      setEcuacion(`${aux1} + ${aux2} = ?`)
    }

  }

  //*************************************************************************************************************** */

  function nuevaRonda(){
    const indice= Math.floor(Math.random() * 4)
    operacion(indice)
    setRespuesta('')

  }

  //*************************************************************************************************************** */

  function verificarRespuesta(){
    const tiempoUsado= tiempo-tiempoRestante
    
    if (parseInt(respuesta) === resultado) {
      setCorrectas(prev=>prev+1)
      setRonda(prev => prev + 1)
      nuevaRonda()
    
    } else { //al momento de tener una respuesta incorrecta, se termina el juego
      setIncorrectas(prev => prev+1)

      navigation.navigate('Resultados_CR',{valores,tiempo,jugador,correctas,incorrectas,sinResponder, dificultad,
        colorDif,modo: 'Contra Reloj'})
    }
  }


  //*************************************************************************************************************** */
  

  function manejarTiempoAgotado(){

    setSinResponder(prev => prev+1)
    setResultRondas(prev=>[...prev,'Tiempo agotado'])
    setTiempoRondas(prev => [...prev,tiempo])

    navigation.navigate('Resultados_CR',{valores,tiempo,jugador,correctas,incorrectas,sinResponder,dificultad,
      colorDif,modo: 'Contra Reloj'})
    
  }

  //*************************************************************************************************************** */

  return (
    
    <View style={styles.container}>

      <Text style={styles.rondaAct}>
        Respuestas: {correctas}</Text>

      <Text style={styles.tiempoRest}>
        Tiempo restante: {tiempoRestante}
        </Text>
      
      <View style={{alignItems:'center'}}>
      <Text style={styles.title}>
        ¿Cuál es el resultado de la siguiente ecuación?</Text>

       <View style={{marginBottom:30, borderWidth:3,borderColor: colorDif.fondo}}>
        <Text style={styles.consigna}>
          {ecuacion}
        </Text>
       </View>
        

          
        <View style={{justifyContent:'center',alignContent:'center'}}>
        <TextInput
                style={styles.input}
                onChangeText={setRespuesta}
                value={respuesta}
                placeholder="Ingrese su respuesta"
                keyboardType='numeric'

                onSubmitEditing={() => verificarRespuesta()}
                returnKeyType="send"
                
                
              />
          </View>

          <TouchableHighlight 
            onPress={() => {verificarRespuesta()}}
            style={{backgroundColor: colorDif.fondo, height: 55, width:110, borderRadius: 5, justifyContent: 'center',
              alignItems: 'center', marginTop: 5}}>
            <Text style={{color: colorDif.letras, fontSize: 15}}> RESPONDER </Text> 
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
    marginBottom: 25,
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