let listasNumeros = [];
let numeroLimite = 5;
let numeroAleatorio = gerarNumeroAleatorio();

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
mensagemInicial();

let tentativa = 1;

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroAleatorio) {
        exibirTextoNaTela('h1', 'Você Acertou!');
        // Correção aqui: se tentativa for igual a 1, usa o singular 'tentativa'
        let palavraTentativa = tentativa == 1 ? 'tentativa' : 'tentativas';
        exibirTextoNaTela('p', `Parabéns! Você acertou o número secreto com ${tentativa} ${palavraTentativa}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute < numeroAleatorio) {
            exibirTextoNaTela('h1', 'Você errou.');
            exibirTextoNaTela('p', 'O número secreto é maior.');
        } else {
            exibirTextoNaTela('h1', 'Você errou.');
            exibirTextoNaTela('p', 'O número secreto é menor.');
        }
        
        tentativa++; 
        limparCampo();
    }
}

function mensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * 10 + 1);
    let quantidadeDeElementosNaLista = listasNumeros.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listasNumeros = [];
    }

    if (listasNumeros.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listasNumeros.push(numeroEscolhido);
        console.log(listasNumeros);
        return numeroEscolhido;
    }
}
 
function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroAleatorio = gerarNumeroAleatorio();
    console.log(numeroAleatorio);
    limparCampo();
    tentativa = 1;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}