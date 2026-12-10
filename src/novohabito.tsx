// importando os componentes do React
import  { View, Text, TextInput } from 'react-native';

export default function HomeScreen( ) {
    return (
        <View>
            <Text> Gerenciador de Tarefas </Text>

            <TextInput placeholder='Digite sua tarefa' />

        </View>
    );
}