
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Item({ jogo, onEditar, onExcluir}) {
    return (
<View style={estilos.Item}>
    <Text style={estilos.titulo}>{jogo.title}</Text>
        <Text>Slug: {String(jogo.slug)}</Text>
        <Text>Preço: R$ {String(jogo.price)}</Text>
        <Text>Gênero: {String(jogo.genre)}</Text>


<View style={estilos.botoesLinha}>
    <TouchableOpacity style={estilos.botao} onPress={() => onEditar(jogo)} >
        <Text>E</Text>
    </TouchableOpacity>
    
<TouchableOpacity style={estilos.botao} onPress={() => onExcluir(jogo.id)} >
   <Text>x</Text>  
</TouchableOpacity>
</View>
</View>
    );
}

const estilos = StyleSheet.create({
Item: {
padding: 12,
backgroundColor: "#eee",
borderRadius: 6,
marginVertical: 8
},
titulo: {
    fontSize: 16,
    fontWeight: "bold",
},
botoesLinha: {
    flexDirection: "row",
    marginTop: 8,
    gap: 10,
},
botao: {
    padding: 6,
    borderWidth: 1,
    borderRadius: 4,
},
});