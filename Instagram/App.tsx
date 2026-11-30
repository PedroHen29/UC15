import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CriarPublicacao from './components/CriarPublicacao';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function App() {
  return (
    <View style={styles.container}>
      <CriarPublicacao/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
