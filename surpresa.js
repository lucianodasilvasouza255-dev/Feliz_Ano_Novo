// ELEMENTOS
const envelope = document.getElementById("envelope");

const botao = document.getElementById("abrirCarta");

// ESTADO DA CARTA
let aberto = false;

// FUNCAO PARA ABRIR
function abrirEnvelope() {

    aberto = !aberto;

    if (aberto) {

        envelope.classList.add("aberto");

        botao.textContent = "Fechar carta";

    } else {

        envelope.classList.remove("aberto");

        botao.textContent = "Abrir minha carta";

    }

}

// CLIQUE NO BOTAO
botao.addEventListener("click", abrirEnvelope);

// EMOJIS FLUTUANTES
const areaCoracoes = document.getElementById("coracoes");

const listaEmojis = ["🎉", "🎊", "🎀", "🎁", "🎇", "🎆"];

let indiceEmoji = 0;

function criarCoracao() {

    const coracao = document.createElement("span");

    coracao.classList.add("coracao");

    // Escolhe um emoji da lista
    coracao.textContent = listaEmojis[indiceEmoji];

    // Passa para o próximo emoji
    indiceEmoji = (indiceEmoji + 1) % listaEmojis.length;

    // Posição horizontal aleatória
    coracao.style.left = Math.random() * 100 + "%";

    // Tamanho aleatório
    coracao.style.fontSize =
        Math.random() * 15 + 15 + "px";

    // Adiciona na tela
    areaCoracoes.appendChild(coracao);

    // Remove depois de 7 segundos
    setTimeout(() => {
        coracao.remove();
    }, 7000);
}

// Cria um emoji a cada 800ms
setInterval(criarCoracao, 800);