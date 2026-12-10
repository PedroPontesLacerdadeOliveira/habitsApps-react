import { Pressable, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useHabitos, PRIORIDADES } from '../context/HabitosContext';

export default function HomeScreen() {
  const router = useRouter();

  const { habitos, concluirHabito, excluirHabito } = useHabitos();

  const totalConcluidas = habitos.filter(
    (item) => item.concluida
  ).length;

  return (
    <View style={styles.container}>
      <Text style={styles.texthome}>
        Olá, Pedro!{'\n'}Preparado para a sua rotina produtiva ?
      </Text>
      <View style={styles.cabecalho}>
        <Ionicons color="#7c3aed" name="book-sharp" size={25}/>
        <Text style={styles.title}>
          HabitsApps - Central de Controle
        </Text>
      </View>

      <Pressable
        onPress={() => router.push('/novohabito')}
        style={({ pressed }) => [
          styles.botaoAdicionar,
          pressed && styles.botaoAdicionarHover,
        ]}
      >
        <Ionicons color="#fff" name="add-circle" size={20}/>
        <Text style={styles.botaoAdicionarTexto}>
          NOVO HÁBITO
        </Text>
      </Pressable>

      <Text style={styles.contador}>
        {totalConcluidas} de {habitos.length} hábitos concluídos
      </Text>

      <View style={styles.lista}>
        {habitos.map((item) => (
          <View key={item.id} style={styles.itemContainer}>
            <View
              style={[
                styles.faixaPrioridade,
                { backgroundColor: PRIORIDADES[item.prioridade].cor },
              ]}
            />

            <TouchableOpacity
              onPress={() => concluirHabito(item.id)}
              style={styles.itemTexto}
            >
              <Ionicons
                color={item.concluida ? '#e60b66' : '#0a0a0a'}
                name={item.concluida ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
              />
              <Text
                style={[
                  styles.item,
                  item.concluida && styles.itemConcluido,
                ]}
              >
                {item.texto}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => excluirHabito(item.id)}
            >
              <Ionicons color="#4e3d3c" name="trash-outline" size={20}/>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0F172A',
  },
  texthome: {
    color: '#d9d9d9',
    fontWeight: 'bold',
    fontSize: 20,
    margin: 50,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#d9d9d9',
  },
  botaoAdicionar: {
    backgroundColor: '#EC4899',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  botaoAdicionarHover: {
    backgroundColor: '#ae3e76',
  },
  botaoAdicionarTexto: {
    color: '#000',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  contador: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 14,
    color: '#d9d9d9',
  },
  lista: {
    marginTop: 5,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#7C3AED',
  },
  faixaPrioridade: {
    width: 6,
    height: 28,
    borderRadius: 3,
    marginRight: 10,
  },
  itemTexto: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  item: {
    fontSize: 16,
    marginLeft: 10,
    color: '#d9d9d9',
  },
  itemConcluido: {
    textDecorationLine: 'line-through',
    color: '#9e9e9e',
  },
});