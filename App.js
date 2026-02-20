import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Entypo from '@expo/vector-icons/Entypo';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={require('./assets/pinguim.png')}
      style={{ width: 140, height: 140, borderRadius: 300, marginTop: 20, resizeMode: 'contain'}}/>
        <Text style={styles.nome}>Dev Junior</Text>
        <Text style={styles.role}>Full Stack Developer</Text>
        <View style={styles.icons}>
      <Ionicons name="logo-github" size={35} color="#b47690" />
      <FontAwesome6 name="linkedin" size={35} color="#b47690" />
      <Entypo name="mail" size={35} color="#b47690" />
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b47690',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '85%',
    backgroundColor: '#ebd8d8',
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    elevation: 10,
  },
  nome: {
    color: '#b47690',
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Georgia',
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 15,
  },
    role: {
    color: '#b47690',
    fontSize: 18,
    fontFamily: 'Georgia',
    textAlign: 'center',
    marginBottom: 25,
    },
    icons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%'
    }

});
