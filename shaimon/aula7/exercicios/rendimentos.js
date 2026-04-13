const prompt = require('prompt-sync') ();

let cotas = parseFloat(prompt('digite a quantidade de cotas.'))
let rendimentos = parseFloat(prompt('digite o valor de rendimentos.'))
let rendimentoTotal = cotas*rendimentos

if (rendimentoTotal>=100){
    console.log ('vc ja tem o saldo suficiente para comprar uma nova cota e reinvestir, seu saldo e : '+rendimentoTotal)

}else{
console.log('acumule mais para reinvestir, seu saldo e:' + rendimentoTotal)
}