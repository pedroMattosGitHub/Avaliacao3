const BASE_URL = "http://177.44.248.50:8080";

export async function listarJogos() {
    const r = await fetch(`${BASE_URL}/games`);
    return r.json();
    
}

export async function buscarJogos(titulo) {
    const r = await fetch(`${BASE_URL}/games/search?title=${titulo}`);
    return r.json();
}
export async function cadastrarJogos(jogo) {
    const r = await fetch(`${BASE_URL}/games`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(jogo),
      
     });
  return r.json()
}

export async function atualizarJogos(id, jogo) {
    const r = await fetch(`${BASE_URL}/games/${id}`,{
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(jogo),
    });
    return r.json();
}

 export async function excluirJogos(id) {
   await fetch(`${BASE_URL}/games/${id}`, {
      method: "DELETE",
    });
    }