const prompt = require('prompt-sync')();

   let quantidadeAtual = parseFloat(prompt(`digite a quantidade atual do produto no estoque: `))
   let quantidademinima = parseFloat(prompt(`digite a quantidade minima de seguranca: `))
   let calculo = quantidadeAtual-quantidademinima

if (quantidadeAtual<quantidademinima){
    console.log("alerta: estoque baixo! e nescessario solicitar a compra de" +calculo)
    
} else ((quantidadeAtual>=quantidademinima))
    console.log(" estoque regularizado")