let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora do Desafio.';

function verificarClickConsole() {
    console.log('O botão foi clicado')
}

function exibirMensagemAlerta() {
    alert('Eu amo JS')
}

function exibirPromptCidade() {
    let cidade = prompt('Digite o nome de uma cidade do Brasil!')
    alert(`Estive em ${cidade} e lembrei de você`)
}

function realizarSoma() {
    numero1 = parseInt(prompt('Insira o primeiro número'));
    numero2 = parseInt(prompt('Insira o segundo número'));
    let somaNumeros = numero1 + numero2;
    alert(`O resultado da soma de ${numero1} e ${numero2} é ${somaNumeros}!`)
}

function realizarSoma() {
    let numero1 = prompt("Recebendo dado 1");
    let numero2 = prompt("Recebendo dado 2");
    let numero1Convertido = parseInt(numero1);
    let numero2Convertido = parseInt(numero2);
    let soma = numero1Convertido + numero2Convertido;

    alert(`Soma ${numero1} + ${numero2} = ${soma}`)
}

function exibirOlaMundoConsole() {
    console.log('Olá, Mundo!');
}

function calcularMediaNumeros() {
    let numero1 = prompt('Digite o primeiro número:');
    let numero2 = prompt('Digite o segundo número:');
    let numero3 = prompt('Digite o terceiro número:');
    let numeroConvertidoInteiro1 = parseInt(numero1);
    let numeroConvertidoInteiro2 = parseInt(numero2);
    let numeroConvertidoInteiro3 = parseInt(numero3);
    let mediaNumeros = (numeroConvertidoInteiro1 + numeroConvertidoInteiro2 + numeroConvertidoInteiro3) / 3;

    return alert(`A média entre os números inseridos é: ${mediaNumeros}!`)
}

function encontrarMaior(a, b) {
  return a > b ? a : b;
}

let maiorNumero = encontrarMaior(15, 9);
console.log(maiorNumero);

function determinarMaiorNumero() {
    let numero1 = prompt('Digite o primeiro número:');
    let numero2 = prompt('Digite o segundo número:');

    let numeroConvertidoInteiro1 = parseInt(numero1);
    let numeroConvertidoInteiro2 = parseInt(numero2);

    if (numeroConvertidoInteiro1 > numeroConvertidoInteiro2) {
        alert(`O número ${numero1} é MAIOR que ${numero2}`);
    } else if (numero1 < numero2) {
        alert(`O número ${numero1} é MENOR que ${numero2}`);
    } else {
        alert('Os números são iguais!');
    }
}

function multiplicarPorEleMesmo() {
    let numero1 = prompt('Digite o número:');
    let numeroConvertidoInteiro1 = parseInt(numero1);

    let multiplicacao = numeroConvertidoInteiro1 * numeroConvertidoInteiro1;

return alert(`O número ${numero1} multiplicado por ele mesmo é igual a: ${multiplicacao}!`);
}

let nota1 = 7;
let nota2 = 6;
let nota3 = 3;
let nota4 = 5;

let media = calcularMedia(nota1, nota2, nota3, nota4);
let mediaJoaozinho = calcularMedia(0, 9, 3, 6);

function calcularMedia(exnota1, exnota2, exnota3, exnota4) {
    let mediaNumeros = (exnota1 + exnota2 + exnota3 + exnota4) / 4;
    return mediaNumeros;
}

function verificarAprovacao(exmedia) {
    let statusAluno = exmedia >= 5 ? 'Aprovado' : 'Reprovado';
    return statusAluno;
}

function exibirAprovacao(media, mediaJoaozinho) {
    console.log(media);
    console.log(mediaJoaozinho);
    console.log(`Média fulaninho: ${media} - Status: ${verificarAprovacao(media)}`);
    console.log(verificarAprovacao(mediaJoaozinho));
}

let alturaEmMetros = prompt("Qual sua altura (em metros)? Ex.: 1.78");
let pesoEmKg = prompt("Qual seu peso (em kilogramas)? Ex.: 68");
let calculoIMC = calcularIMC(alturaEmMetros, pesoEmKg);
let IMCAbaixoDoPeso = "Seu IMC está abaixo de 18,5 - Você está abaixo do peso." ;
let IMCPesoSaudavel = "Seu IMC está entre 18,5 e 24,9 - Seu peso está adequado!";
let IMCSobrepeso = "Seu IMC está entre 25 e 29,9 - Você está com sobrepeso (obesidade grau 1).";
let IMCObesidade = "Seu IMC está entre 30 e 39,9 - Cuidado! Obesidade grau 2.";
let IMCObesidadeGrave = "Seu IMC está maior que 40 - Cuidado! Obesidade grave (grau 3)!";
let classificacaoIMC = exibirClassificacaoIMC();

function calcularIMC(alturaEmMetros, pesoEmKg){
    let resultadoIMC = pesoEmKg / (alturaEmMetros * alturaEmMetros);
    let resultadoIMCArredondado = resultadoIMC.toFixed(2);
    return resultadoIMCArredondado;
}

function exibirClassificacaoIMC() {
    alert(`O seu Índice de Massa Corporal é de ${calculoIMC}`);
    if (calculoIMC < 18.5) {
        alert(IMCAbaixoDoPeso);
    } else if (calculoIMC >= 18.5 && calculoIMC < 25) {
        alert(IMCPesoSaudavel);
    } else if (calculoIMC >= 25 && calculoIMC < 30) {
        alert(IMCSobrepeso);
    } else if (calculoIMC >= 30 && calculoIMC < 40) {
        alert(IMCObesidade);
    } else {
        alert(IMCObesidadeGrave);
    }
}

// função cálculo fatorial
// Regras de negócio: 
// Fatorial de 0 é 1
// Fatoorial não se aplica a números negativos
// Fatorial de 1 é 1
// n! = n * (n-1)

//espera um número positivo inteiro, igual ou maior que zero
//retorna o valor fatorial do número dado

alert("Boas-vindas ao cálculo fatorial!");
let numeroRecebido = parseInt(prompt("Insira um número positivo inteiro, igual ou maior que zero:"));
let resultadoFatorial = calcularFatorial(numeroRecebido);

function calcularFatorial(numero) {
    if (numero < 0 || isNaN(numero)) {
        alert("A função espera um número positivo inteiro, igual ou maior que zero.");
    } else if (numero === 0) {
        alert("Fatorial de 0 é 1. 0! = 1.");
    } else {
        let resultado = 1;
        for (let i = numeroRecebido; i >= 1; i--) {
            resultado = resultado * i;
        }
        return resultado;
    }
}

alert(`O fatorial de ${numeroRecebido} é ${resultadoFatorial}!`);

// desafio 3 - conversão de moeda dólar > real
// considerar cotação R$4,80
// Regras: conversão de moeda - multiplicação pelo valor da conversão no formato 'regra de três'

let valorInformado = parseInt(prompt("Informe o valor em USD a ser convertido:"));
let valorConvertido = converterMoedaUSDBRL(valorInformado);

function converterMoedaUSDBRL(valorInformado) {
    let cotacaoDolar = 4.80;
    let valor = valorInformado * cotacaoDolar;
    return valor;
}

alert(`Na cotação atual, USD${valorInformado} equivale a BRL${valorConvertido}.`);

// Desafios 4 e 5
//função que mostre na tela a área e o perímetro de uma sala retangular, 
// utilizando altura e largura que serão dadas como parâmetro.
//função que mostre na tela a área e o perímetro de uma sala circular, 
// utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.


function exibirPromptCalculadora() {
    let opcoes = prompt("Calculadora de Área e Perímetro. Digite '1' para ambiente retangular e '2' para ambiente circular.");
    if (opcoes == 1) {
        let comprimentoRetangulo = parseInt(prompt("Informe o comprimento da sala em metros:"));
        let larguraRetangulo = parseInt(prompt("Informe a largura da sala em metros:"));
        areaEPerimetroRet = calcularRetangulo(comprimentoRetangulo, larguraRetangulo);
        alert(areaEPerimetroRet);
    } else if (opcoes == 2) {
        let diametroCirculo = parseInt(prompt("Informe o diâmetro da sala em metros:"));
        calcularCirculo(diametroCirculo);
        areaEPerimetroCir = calcularCirculo(diametroCirculo);
        alert(areaEPerimetroCir);
    } else {
        alert("Fora do escopo.")
    }
}

function calcularRetangulo(comprimento, largura) {
    let perimetro = 2 * (comprimento + largura);
    let area = comprimento * largura;
    let areaEPerimetroRet = `A área do retângulo é: ${area.toFixed(2)}m² e o seu perímetro é de: ${perimetro.toFixed(2)}m.`;
    return areaEPerimetroRet;
}
function calcularCirculo(diametro) {
    let valorDePi = 3.14;
    let perimetro = valorDePi * diametro;
    let area = valorDePi * (diametro / 2) * (diametro / 2);
    let areaEPerimetroCir = `A área da circunferência é: ${area.toFixed(2)}m² e o seu perímetro é de: ${perimetro.toFixed(2)}m.`;
    return areaEPerimetroCir;
}

function mostrarTabuada(numero) {
  for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
  }
}

// Exemplo de uso
let numero = 7;
mostrarTabuada(numero);