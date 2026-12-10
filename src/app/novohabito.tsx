import { useState } from 'react';
import { Pressable, View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useHabitos, PRIORIDADES, Prioridade } from '../context/HabitosContext';

export default function NovoHabitoScreen() {
  const router = useRouter();

  const { adicionarHabito } = useHabitos();

  const [habito, setHabito] = useState('');

  const [prioridade, setPrioridade] = useState<Prioridade>('media');

  function salvarHabito() {
    if (!habito.trim()) return;

    adicionarHabito(habito, prioridade);
    setHabito('');

    router.back();
  }

  const opcoes = Object.keys(PRIORIDADES) as Prioridade[];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Novo hábito
      </Text>

      <TextInput onChangeText={setHabito} placeholder="Escreva seu novo hábito..." style={styles.input} value={habito}/>

      <Text style={styles.label}>
        Prioridade
      </Text>

      {opcoes.map((chave) => (
        <Pressable
          key={chave}
          onPress={() => setPrioridade(chave)}
          style={[
            styles.opcao,
            prioridade === chave && {
              borderColor: PRIORIDADES[chave].cor,
              borderWidth: 2,
            },
          ]}
        >
          <View
            style={[
              styles.bolinha,
              { backgroundColor: PRIORIDADES[chave].cor },
            ]}
          />

          <View style={styles.opcaoTexto}>
            <Text style={styles.opcaoNome}>
              {PRIORIDADES[chave].nome}
            </Text>
            <Text style={styles.opcaoDescricao}>
              {PRIORIDADES[chave].descricao}
            </Text>
          </View>

          {prioridade === chave && (
            <Ionicons
              color={PRIORIDADES[chave].cor}
              name="checkmark-circle"
              size={22}
            />
          )}
        </Pressable>
      ))}

      <Pressable
        onPress={salvarHabito}
        style={({ pressed }) => [
          styles.botaoSalvar,
          pressed && styles.botaoSalvarHover,
        ]}
      >
        <Ionicons color="#fff" name="add-circle" size={20}/>
        <Text style={styles.botaoSalvarTexto}>
          SALVAR HÁBITO
        </Text>
      </Pressable>

      <Pressable onPress={() => router.back()} style={styles.botaoCancelar}>
        <Text style={styles.botaoCancelarTexto}>
          Cancelar
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0F172A',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#d9d9d9',
  },
  input: {
    borderWidth: 1,
    borderColor: '#7C3AED',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#d9d9d9',
  },
  label: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
    color: '#d9d9d9',
  },
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  bolinha: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  opcaoTexto: {
    flex: 1,
  },
  opcaoNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d9d9d9',
  },
  opcaoDescricao: {
    fontSize: 12,
    color: '#9e9e9e',
  },
  botaoSalvar: {
    backgroundColor: '#EC4899',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  botaoSalvarHover: {
    backgroundColor: '#ae3e76',
  },
  botaoSalvarTexto: {
    color: '#000',
    fontWeight: 'bold',
    marginLeft: 6,
  },
  botaoCancelar: {
    padding: 15,
    alignItems: 'center',
  },
  botaoCancelarTexto: {
    color: '#9e9e9e',
  },
});