import { View, Text, TouchableHighlight,StyleSheet} from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function DifficultyScreen({navigation}) {

  const route = useRoute();
  const { jugador } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Elija su dificultad</Text>

      <View style={styles.containerBotones}>

      <TouchableHighlight 
        onPress={() => navigation.navigate('Ajustes',{jugador, dificultad: 'Fácil',colorDif:{fondo:'#5dbe09ef',letras:'white'}, 
          min: 20, max: 30, pred:25,valores:10})}
        style={{width: 300, height: 130, backgroundColor:'#5dbe09ef', justifyContent: 'center',alignItems:'center',
          marginBottom:20
        }}>
        <Text style={{color: 'white',fontSize:20,fontWeight:'bold'}}> Fácil </Text> 
        </TouchableHighlight>


        <TouchableHighlight 
        onPress={() => navigation.navigate('Ajustes',{jugador, dificultad: 'Media',colorDif:{fondo: 'yellow', letras:'black'}, 
          min:10,max:20,pred:15,valores:20})}
        style={{width: 300, height: 130, backgroundColor:'yellow', justifyContent: 'center',alignItems:'center',
          marginBottom:20
        }}>
        <Text style={{color: 'black', fontSize:20,fontWeight:'bold'}}> Media </Text> 
        </TouchableHighlight>


        <TouchableHighlight 
        onPress={() => navigation.navigate('Ajustes',{jugador, dificultad: 'Difícil',colorDif:{fondo:'red',letras:'white'},min:1,max:10,pred:5,valores: 30})}
        style={{width: 300, height: 130, backgroundColor:'red', justifyContent: 'center',alignItems:'center'}}>
        <Text style={{color: 'white',fontSize:20,fontWeight:'bold'}}> Difícil </Text> 
        </TouchableHighlight>

        </View> 

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff00',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    alignContent:'space-between'
  },
  containerBotones: {
    flex: 1,
    alignContent: 'space-between',
    marginTop:30,

  },
  title: {
    fontSize: 40,
    color: 'black',
    marginBottom: 10,
    marginTop:50,
    fontWeight: 'bold',
    justifyContent:'center',
  },
});