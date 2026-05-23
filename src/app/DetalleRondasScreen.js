import { View, Text, StyleSheet,ScrollView} from 'react-native'
import { useRoute } from '@react-navigation/native';

export default function DestalleRondasScreen() {

    const route=useRoute();
    const {resultRondas,tiempoRondas} = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}> - Rondas - </Text>

      <ScrollView style={{width:'100%'}} showsVerticalScrollIndicator={false}>
        
        {tiempoRondas.map((tiempoRonda, index) => {
            const resultado = resultRondas[index]
            let colorResultado = '#999'
            if (resultado === 'Correcto') {
                colorResultado = '#00C853'
            }
            else if (resultado === 'Incorrecto') {
                colorResultado = '#D50000'
            }
            else {
                colorResultado = '#FF9100'
            }
            return (
            
            <View
            key={index}
            style={styles.roundCard}>
                
            <Text style={styles.roundTitle}>
            Ronda {index + 1}
            </Text>

            <Text style={styles.roundText}>
            Tiempo: {tiempoRonda}s
            </Text>

            <Text
            style={[
                styles.roundResult,
                { color: colorResultado }
            ]}
            >
            {resultado}
            </Text>
            
            
            </View>
      
          )
        })}
        
        </ScrollView>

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
    alignItems:'center',
  },
  title: {
    fontSize: 50,
    color: 'black',
    fontWeight: 'bold',
    marginBottom:25,
    justifyContent:'center',

  },
  roundCard: {
  backgroundColor: '#F3F3F3',
  padding: 15,
  borderRadius: 5,
  marginBottom: 12,
  width: 350
},
roundTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 8
},
roundText: {
  fontSize: 16,
  marginBottom: 5
},
roundResult: {
  fontSize: 18,
  fontWeight: 'bold'
},
})