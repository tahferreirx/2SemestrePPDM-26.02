import { Button, Image, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={style.conteiner}>

    <Image 
    source={{uri: "https://preview.redd.it/smoke-cat-v0-pwqnbjfd7iqd1.jpeg?width=1170&format=pjpg&auto=webp&s=1f9b5b955a181f733fffae8a34c77a65f510a526"}}
    style={style.foto}
    />

    <Text>
      Banguela
    </Text>

    <Button title="Toque aqui..."
    onPress={()=> {alert("Olá Banguela")}}
    />
    
  </View>

  );
}

const style = StyleSheet.create({
  conteiner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "red",
    borderRadius: 10,
  },
  foto: {
    width:200,
    height: 200,
    resizeMode: "contain",
  }
});