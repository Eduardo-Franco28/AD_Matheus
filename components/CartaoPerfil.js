// Dupla: Gabriel Brito dos Anjos e Luiza de Assis Marinho
import {View, Text, StyleSheet, Alert, TouchableOpacity} from 'react-native';

const CartaoPerfil = ({nome, profissao, cidade, email}) => {
    return(
        <View style = {styles.container}>
            <Text style = {styles.container}>{nome}</Text>
            <Text style = {styles.info}>{profissao}</Text>
            <Text style = {styles.info}>{cidade}</Text>
            <Text style = {styles.info}>{email}</Text>

            <TouchableOpacity
                onPress = {() => Alert.alert('Contato', `Email: ${email}`)}
            >
                <Text>Entrar em Contato!</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backGroundColor: 'rgb(255, 255, 255)',
        borderRadius: 10,
    },
    title:{
        fontSize: 20,
        fontWeight: 'bold'
    },
    info:{
        fontSize: 12,
        color: '#929292'
    }
})