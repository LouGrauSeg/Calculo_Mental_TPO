import { View, Text,StyleSheet,TextInput,Button,ToastAndroid,TouchableHighlight,Pressable} from 'react-native';
import { useRoute } from '@react-navigation/native';
import React, { useState,useEffect } from 'react';


export default function MultipleChoice({navigation}) {

  const route = useRoute();
  const {jugador,dificultad,colorDif,iteraciones,tiempo,valores} = route.params || {};
  
  const [resultado,setResultado]=useState(0);


  const [ecuacion,setEcuacion]=useState('');
  const [ronda,setRonda] =useState(1);
  const [tiempoRestante, setTiempoRestante] = useState(tiempo)
  
  const [colorActual,setColorActual]=useState('')

  const [correctas,setCorrectas]=useState(0)
  const [incorrectas,setIncorrectas]=useState(0)
  const [sinResponder, setSinResponder]=useState(0)

  const [puntuacion,setPuntuacion]=useState(0)

  const [tiempoRondas, setTiempoRondas]=useState([])
  const [resultRondas, setResultRondas]=useState([])

  const [rondaTerminada, setRondaTerminada] = useState(false)

  const [opciones, setOpciones] = useState([]);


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
  // genero opciones para poner en la grilla
  const opcio=new Set()
  opcio.add(resultadoReal)
  let min = Math.max(0, resultadoReal - 10)
  let max = resultadoReal + 10

  while(opcio.size<4){
    opcio.add(Math.floor(Math.random() * (max - min + 1)) + min)
  }
  const arrayAuxi = [...opcio]
  const mezclado=mezclarArray(arrayAuxi)
  
  //actualizar estados
  setResultado(resultadoReal)
  setOpciones(mezclado)
  setEcuacion(`${textoOperacion} = ?`)
}

//*************************************************************************************************************** */

function mezclarArray(array) {
  let indiceActual = array.length, indiceAleatorio;

  // Mientras queden elementos por mezclar
  while (indiceActual !== 0) {
    // Seleccionar un elemento restante sin mezclar
    indiceAleatorio = Math.floor(Math.random() * indiceActual);
    indiceActual--;

    // Intercambiar el elemento actual con el elemento aleatorio usando destructuring
    [array[indiceActual], array[indiceAleatorio]] = [
      array[indiceAleatorio], array[indiceActual]
    ];
  }
  return array;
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
    
    if (respuesta===resultado) {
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
        resultRondas, dificultad,colorDif,modo: 'Multiple Choice'})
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
        resultRondas,dificultad,colorDif,modo: 'Multiple Choice'})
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
        ¿Cuál es el resultado de la siguiente ecuación?</Text>

       <View style={{marginBottom:40, borderWidth:3,borderColor:colorDif.fondo}}>
        <Text style={styles.consigna}>
          {ecuacion}
        </Text>
       </View>


       <View style={styles.grid}>
       
             {opciones.map((opcion, index) => {
               return (
                 <Pressable
                   key={index}
                   style={styles.card}
                   onPress={() => verificarRespuesta(opcion)}
                 >
       
                   <Text
                     style={styles.cardText}> {opcion}</Text>
                 </Pressable>
               )
             })}
       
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
    fontSize: 20,
    fontWeight: 'bold'
  },
 
 }) 