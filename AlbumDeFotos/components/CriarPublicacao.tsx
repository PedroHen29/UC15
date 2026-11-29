import { useState } from "react";

import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from "react-native";

import * as ImagePicker from "expo-image-picker";

const CriarPublicacao = () => {
    const [fotos, setFotos] = useState<string[]>([])
    const [legenda, setLegenda] = useState('')

    const escolherDaGaleria = async() => {
        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: false,
            allowsMultipleSelection: true,
            quality: 0.8
        })

        if(!resultado.canceled){
            const novasFotos = resultado.assets.map((imagem) => imagem.uri)

            setFotos((fotosAnteriores) => [
                ...fotosAnteriores,
                ...novasFotos
            ])
        }
    }
    return(
        <View>
            <Text>Publicar Foto</Text>
            <TouchableOpacity style={style.botao} onPress={escolherDaGaleria}>Escolher Da Galeria</TouchableOpacity>
            <FlatList data={fotos} keyExtractor={(item, index) => index.toString()} numColumns={2} renderItem={({item}) => (
                <View>
                    <Image source={{uri: item}} style={{ width: 200, height: 200 }}></Image>
                </View>
            )} >

            </FlatList>
        </View>
    )
}

export default CriarPublicacao

const style = StyleSheet.create({
    botao: {backgroundColor: '#007AFF', padding: 4, borderRadius: 4, color: 'white', fontFamily: 'Arial', fontWeight: '500'}
})