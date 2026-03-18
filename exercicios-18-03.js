// // Ex. 1
// const idade = Number(prompt("Digite sua idade para continuar:"))

// if (idade >= 18) {
//     console.log(`Tendo ${idade} anos de idade, você é maior de idade`);
// }
// else {
//     console.log(`Tendo ${idade} anos de idade, você é menor de idade`);
// }


// // Ex. 2
// const numero = Number(prompt("Digite um Número (Positivo ou Negativo)"))

// if (numero >= 1) {
//     console.log(`O Número escolido (${numero}), é positivo`);
// }
// else {
//     console.log(`O Número escolhido (${numero}), é negativo`);
// }


// // Ex. 3
// const nota = prompt("Insira a sua nota:")

// if (nota >= 60) {
//     console.log(`Com a nota de ${nota}, você foi aprovado!`);
// }
// else {
//     console.log(`Com a nota de ${nota}, você foi reprovado!`);
// }


// // Ex. 4
// const numeroAleatorio = prompt("Insira um Número (Positivo ou Negativo)")

// if (numeroAleatorio >= 1) {
//     console.log(`O Número Selecionado (${numeroAleatorio}), é Positivo`);
// }
// else if (numeroAleatorio < 0){
//     console.log(`O Número Selecionado (${numeroAleatorio}), é Negativo`);
// }
// else {
//     console.log("O Número Selecionado é 0");
// }


// // Ex. 5
// const idade2 = prompt("Qual a sua idade?")

// if (idade2 <= 12) {
//     console.log(`Com essa idade (${idade2}), você ainda é criança`)
// }
// else if (idade2 >= 13 && idade2 <= 17) {
//     console.log(`Com essa idade (${idade2}), você ainda é adolescente`);
// }
// else {
//     console.log(`Com essa idade (${idade2}), você já é adulto`);
// }


// // Ex. 6
// const numeroDaDivisao = Number(prompt("Insira um Número positivo:"))
// const resultadoDaDivisao = (numeroDaDivisao % 2)

// if (resultadoDaDivisao === 1) {
//     console.log(`O Número ${numeroDaDivisao}, não é divisível por 2`);
// }
// else {
//     console.log(`O Número ${numeroDaDivisao}, é divisível por 2`);
// }



// 1. Calculadora simples
let num1 = prompt("Digite o primeiro número:");
let num2 = prompt("Digite o segundo número:");
let operacao = prompt("Digite a operação (+, -, *, /):");

if (operacao === "+") {
    resultado = num1 + num2;
} else if (operacao === "-") {
    resultado = num1 - num2;
} else if (operacao === "*") {
    resultado = num1 * num2;
} else if (operacao === "/") {
    if (num2 !== 0) {
        resultado = num1 / num2;
    } else {
        alert("Erro: divisão por zero!");
        return;
    }
} else {
    alert("Operação inválida!");
    return;
}


// 2. Maior entre três números
function maiorNumero() {
    let a = parseFloat(prompt("Digite o primeiro número:"));
    let b = parseFloat(prompt("Digite o segundo número:"));
    let c = parseFloat(prompt("Digite o terceiro número:"));

    let maior;

    if (a >= b && a >= c) {
        maior = a;
    } else if (b >= a && b >= c) {
        maior = b;
    } else {
        maior = c;
    }

    alert("O maior número é: " + maior);
}

// 3. Desconto em compras
function calcularDesconto() {
    let valor = parseFloat(prompt("Digite o valor da compra:"));

    if (valor > 100) {
        let desconto = valor * 0.10;
        let valorFinal = valor - desconto;
        alert("Valor com desconto: R$ " + valorFinal.toFixed(2));
    } else {
        alert("Valor sem desconto: R$ " + valor.toFixed(2));
    }
}

// 4. Sistema de login simples
function login() {
    let usuario = prompt("Digite o usuário:");
    let senha = prompt("Digite a senha:");

    if (usuario === "admin" && senha === "1234") {
        alert("Login bem-sucedido!");
    } else {
        alert("Acesso negado!");
    }
}
