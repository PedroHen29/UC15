import { useState } from "react";

import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

const CriarPublicacao = () => {
  const [fotos, setFotos] = useState<string[]>([]);
  const [legenda, setLegenda] = useState("");

  const escolherDaGaleria = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      allowsMultipleSelection: true,
      selectionLimit: 5,
      quality: 0.8,
    });

    if (!resultado.canceled) {
      const novasFotos = resultado.assets.map((imagem) => imagem.uri);

      setFotos((fotosAnteriores) => [...fotosAnteriores, ...novasFotos]);
    }
  };

  const tirarFoto = async () => {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      alert("Permissão para utilizar a camera negada! ");
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync();
    if (!resultado.canceled) {
      const novasFotos = resultado.assets.map((imagem) => imagem.uri);
      setFotos((fotosAnteriores) => [...fotosAnteriores, ...novasFotos]);
    }
  };
  function publicar() {
    if (fotos.length === 0) {
      Alert.alert("Nenhuma foto selecionada.");
    } else {
      Alert.alert("Publicação realizada!", `Legenda: ${legenda}`);
      setFotos([]);
      setLegenda("");
    }
  }
  return (
    <View style={style.container}>
      <Text style={style.titulo}>Nova Publicação</Text>
      <TouchableOpacity style={style.botao} onPress={escolherDaGaleria}>
        <Text style={style.textoBtn}>Escolher foto da galeria</Text>
      </TouchableOpacity>
      <TouchableOpacity style={style.botao} onPress={tirarFoto}>
        <Text style={style.textoBtn}>Tirar Foto</Text>
      </TouchableOpacity>
      <FlatList
        data={fotos}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        renderItem={({ item }: { item: string }) => (
          <View style={style.itemFoto}>
            <Image source={{ uri: item }} style={style.preview} />
          </View>
        )}
      />
      <TextInput
        style={style.inputLegenda}
        placeholder="Escreva uma legenda..."
        placeholderTextColor="#999"
        value={legenda}
        onChangeText={setLegenda}
        multiline
      />
      <TouchableOpacity onPress={publicar} style={style.botao}>
        <Text style={style.textoBtn}>Publicar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CriarPublicacao;

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 55,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },

  titulo: {
    fontSize: 23,
    fontWeight: "700",
    color: "#262626",
    marginBottom: 25,
    textAlign: "center",
  },

  botao: {
    backgroundColor: "#3797EF",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },

  textoBtn: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  inputLegenda: {
    backgroundColor: "#e0dede",
    borderRadius: 10,
    padding: 15,
    fontSize: 15,
    color: "#000000",
    minHeight: 90,
    textAlignVertical: "top",
    marginTop: 10,
    marginBottom: 10,
    fontWeight: "600",
  },
  itemFoto: {
    flex: 1,
    margin: 4,
  },

  preview: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: "#EEEEEE",
  },
});
