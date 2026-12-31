// =================================
// CONTAGEM REGRESSIVA
// =================================

const dataAnoNovo = new Date(2027, 0, 1, 0, 0, 0);

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");
const mensagem = document.getElementById("mensagem");

function atualizarContagem() {

    const agora = new Date();
    const diferenca = dataAnoNovo - agora;

    if (diferenca <= 0) {

        dias.textContent = "00";
        horas.textContent = "00";
        minutos.textContent = "00";
        segundos.textContent = "00";

        mensagem.textContent =
            "FELIZ ANO NOVO, SOPHIA! 💜";

        return;
    }

    const d = Math.floor(diferenca / 86400000);
    const h = Math.floor((diferenca / 3600000) % 24);
    const m = Math.floor((diferenca / 60000) % 60);
    const s = Math.floor((diferenca / 1000) % 60);

    dias.textContent = String(d).padStart(2, "0");
    horas.textContent = String(h).padStart(2, "0");
    minutos.textContent = String(m).padStart(2, "0");
    segundos.textContent = String(s).padStart(2, "0");

}

atualizarContagem();

setInterval(atualizarContagem, 1000);


// =================================
// FOGOS DE ARTIFICIO
// =================================

const canvas = document.getElementById("fogos");
const ctx = canvas.getContext("2d");

let particulas = [];

function ajustarCanvas() {

    const escala = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * escala;
    canvas.height = window.innerHeight * escala;

    ctx.setTransform(escala, 0, 0, escala, 0, 0);

}

ajustarCanvas();

window.addEventListener("resize", ajustarCanvas);


// CRIAR EXPLOSAO

function criarFogo() {

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.65;

    const cores = [
        "#d98aff",
        "#ff70e8",
        "#a56bff",
        "#ffffff",
        "#ffd6ff"
    ];

    const cor = cores[
        Math.floor(Math.random() * cores.length)
    ];

    for (let i = 0; i < 45; i++) {

        const angulo = Math.random() * Math.PI * 2;
        const velocidade = Math.random() * 4 + 1;

        particulas.push({

            x: x,
            y: y,

            vx: Math.cos(angulo) * velocidade,
            vy: Math.sin(angulo) * velocidade,

            vida: 100,
            cor: cor,
            tamanho: Math.random() * 2 + 1

        });

    }

}


// ANIMAR FOGOS

function animarFogos() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particulas.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.025;
        p.vida -= 1.5;

        ctx.globalAlpha = Math.max(0, p.vida / 100);
        ctx.fillStyle = p.cor;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.tamanho,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (p.vida <= 0) {
            particulas.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animarFogos);

}

animarFogos();

setInterval(criarFogo, 1200);