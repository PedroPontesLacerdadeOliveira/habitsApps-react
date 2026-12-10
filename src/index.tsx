import { useState } from 'react';
import { Pressable, View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

 
export default function HomeScreen() {
  
  const [tarefa, setTarefa] = useState('');
 
  const [tarefas, setTarefas] = useState([
    {
      id: 1,
      texto: 'Estudar React-Native',
      concluida: false,
    },
    {
      id: 2,
      texto: 'Aprender useState',
      concluida: false,
    },
  ]);
 
  // Adicionar tarefa
  function adicionarTarefa() {
    if (!tarefa.trim()) return;
 
    const novaTarefa = {
      id: Date.now(),
      texto: tarefa,
      concluida: false,
    };
 
    setTarefas([...tarefas, novaTarefa]);
    setTarefa('');
  }
 
  // Concluir ou desfazer tarefa
  function concluirTarefa(id: number) {
    setTarefas(
      tarefas.map((item) =>
        item.id === id
          ? { ...item, concluida: !item.concluida }
          : item
      )
    );
  }
 
  // Excluir tarefa
  function excluirTarefa(id: number) {
    setTarefas(
      tarefas.filter((item) => item.id !== id)
    );
  }
 
  // Contador de tarefas concluídas
  const totalConcluidas = tarefas.filter(
    (item) => item.concluida
  ).length;
 
  return (
    <View style={styles.container}>
 <Text style={styles.texthome}>
          Olá, Pedro! 
        </Text>
<Text style={styles.texthome}>
           Preparado para a sua rotina produtiva ?
        </Text>
      {/* Cabeçalho */}
      <View style={styles.cabecalho}>
        <Ionicons
          name="book-sharp"
          size={25}
          color="#7c3aed"
        />
 
        <Text style={styles.title}>
          HabitsApps - Central de Controle
        </Text>
      </View>
 
      {/* Campo para adicionar tarefa */}
      <TextInput
        style={styles.input}
        placeholder="Escreva seu novo hábito..."
        value={tarefa}
        onChangeText={setTarefa}
      />
 
      {/* Botão adicionar */}
      <Pressable
        onPress={adicionarTarefa}
        style={({ hovered }) => [
        styles.botaoAdicionar,
        hovered && styles.botaoAdicionarHover,
      ]}
      >
        <Ionicons
          name="add-circle"
          size={20}
          color="#fff"
        />
 
        <Text style={styles.botaoAdicionarTexto}>
          ADICIONAR
        </Text>
      </Pressable>
     
      {/* Contador */}
      <Text style={styles.contador}>
        {totalConcluidas} de {tarefas.length} hábitos concluídas
      </Text>
 
      {/* Lista de tarefas */}
      <View style={styles.lista}>
        {tarefas.map((item) => (
          <View
            key={item.id}
            style={styles.itemContainer}
          >
 
            {/* Tarefa */}
            <TouchableOpacity
              style={styles.itemTexto}
              onPress={() => concluirTarefa(item.id)}
            >
              <Ionicons
                name={
                  item.concluida
                    ? 'checkmark-circle'
                    : 'ellipse-outline'
                }
                size={22}
                color={
                  item.concluida
                    ? '#0a0a0a'
                    : '#e60b66'
                }
              />
 
              <Text
                style={[
                  styles.item,
                  item.concluida &&
                    styles.itemConcluido,
                ]}
              >
                {item.texto}
              </Text>
            </TouchableOpacity>
 
            {/* Botão excluir */}
            <TouchableOpacity
              onPress={() => excluirTarefa(item.id)}
            >
              <Ionicons
                name="trash-outline"
                size={20}
                color="#4e3d3c"
              />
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
  texthome:{
  color:'#d9d9d9',
  fontWeight: 'bold',
  fontSize: 20,
  margin: 20,
  marginTop:0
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
    color: '#d9d9d9'
  },
 
  input: {
    borderWidth: 1,
    borderColor: '#7C3AED',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#d9d9d9'
  },
 
  botaoAdicionar: {
    backgroundColor: '#EC4899',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    transitionProperty: 'background-color, transform',
    transitionDuration: '200ms',
    transitionTimingFunction: 'ease-in-out'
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
 