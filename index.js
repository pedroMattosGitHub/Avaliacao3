import { useEffect, useState } from "react";
import {View, TextInput, Button, FlatList, StyleSheet } from "react-native";
import Item from "./items";
import { listarJogos,buscarJogos,cadastrarJogos,atualizarJogos,excluirJogos } from "./api";

export default function TelaPrincipal() {
const[titulo, setTitulo] = useState("");
const[slug, setSlug] = useState("");
const[preco,setPreco] = useState("");
const[genero,setGenero] = useState(""); 

const[jogos, setJogos] = useState([]); 
const[idEdicao, setIdEdicao] = useState(null);

async function carregarJogos() {
    const dados = await listarJogos();
    
    setJogos(dados);
    
}

async function onBuscar () {
    if (titulo.trim() === "") {
        carregarJogos();
        return;
    }
const dados = await buscarJogos(titulo);
setJogos(dados);
}

async function onSalvar() {
    if (!titulo || !slug || !preco) {
        alert("Preencha os campos obrigatórios!");
        return;
    }


    const jogo = {
 title: titulo,
slug: slug,
price: Number(preco),
genre: genero,
description: null,
developer: null,
publisher: null,
platform: null,
release_date: null

};
   

if (idEdicao) {
    await atualizarJogos(idEdicao, jogo);
    setIdEdicao(null);
} else {
    await cadastrarJogos(jogo);
}

limpar();
carregarJogos();

}

function limpar () {
    setTitulo("");
    setSlug("");
    setPreco("");
    setGenero("");
    setIdEdicao(null);
}

function onEditar (jogo) {
    setTitulo(jogo.title);
    setSlug(jogo.slug);
    setPreco(String(jogo.price));
    setGenero(jogo.genre || "");
    jogo.description =null;
    jogo.developer =null;
    jogo.publisher =null;
    jogo.platform =null;
    jogo.release_date =null;
    setIdEdicao(jogo.id);
}

async function onExcluir(id) {
   await excluirJogos(id)
   carregarJogos(); 
}
useEffect(() => {
    carregarJogos();
}, []);

return (

<View style={estilos.area}>
    <TextInput
    style={estilos.campo}
    placeholder="Título"
    value={titulo}
    onChangeText={setTitulo}
    />


    <TextInput
    style={estilos.campo}
    placeholder="Slug"
    value={slug}
    onChangeText={setSlug}
    />

  <TextInput
    style={estilos.campo}
    placeholder="Preço"
    value={preco}
    onChangeText={setPreco}
    keyboardType="numeric"
    />

  <TextInput
    style={estilos.campo}
    placeholder="Gênero"
    value={genero}
    onChangeText={setGenero}
    />

<View style={estilos.linhaBotoes}>
    <Button title="Pesquisar" onPress={onBuscar}/>
<Button title={idEdicao ? "Atualizar" : "Salvar"} onPress={onSalvar}/>
</View>

<FlatList
data={jogos}
keyExtractor={(item) => String(item.id)}
renderItem={({item}) => (
    <Item jogo={item} onEditar={onEditar} onExcluir={onExcluir}/>
)}
/>
</View>
);
}

const estilos = StyleSheet.create({
    area: {
        padding: 15,
        flex: 1,
    },
    campo: {
        borderWidth: 1,
        borderRadius: 5,
        padding: 8,
        marginBottom: 12,
    },
    linhaBotoes: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 15,
    }
})