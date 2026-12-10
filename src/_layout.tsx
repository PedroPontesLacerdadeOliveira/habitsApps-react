//
import{ Stack } from 'expo-router';
import { View, Text, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Layout() {
    return (
         <SafeAreaView style={styles.container}>

      {/* Cabeçalho personalizado */}
      <View style={styles.cabecalho}>

        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.logo}
        />

        <Text style={styles.titulo}>
          HabitsApps
        </Text>

        <Text style={styles.subtitulo}>
          Seus hábitos de uma forma muito mais organizada
        </Text>

      </View>

      {/* Navegação das páginas */}
      <View style={styles.conteudo}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: '#0F172A',
            },
          }}
        />
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  cabecalho: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: '#0F172A',
  },

  logo: {
    width: 110,
    height: 110,
    resizeMode: 'contain',
    marginBottom: 10,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitulo: {
    fontSize: 14,
    color: '#AAAAAA',
    marginTop: 5,
  },

  conteudo: {
    flex: 1,
    borderBottomColor: '#000'
  },

});